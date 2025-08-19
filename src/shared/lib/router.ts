import { createElement } from 'react'
import { existsSync } from 'fs'
import { join } from 'path'

const PROJECT_ROOT = process.cwd()

interface RouteResult {
    component: React.ReactElement
    status: number
    redirect?: string
}

export async function resolveRoute(requestPath: string): Promise<RouteResult> {
    const cleanPath = requestPath.replace(/^\/|\/$/g, '') || 'page'
    const isProtected = ['/dashboard'].includes(`/${cleanPath}`)

    // Simulación de autenticación
    const isAuthenticated = true // ← reemplaza con tu lógica

    if (isProtected && !isAuthenticated) {
        return {
            component: createElement('div'),
            status: 302,
            redirect: `/login?redirect=${encodeURIComponent(requestPath)}`
        }
    }

    const pathSegments = cleanPath.split('/').filter(Boolean)
    const dynamicPath = pathSegments.map(s => (s.startsWith('[') ? '[param]' : s)).join('/')

    const possiblePaths = [
        join(PROJECT_ROOT, 'src', 'app', cleanPath, 'page.tsx'),
        join(PROJECT_ROOT, 'src', 'app', cleanPath, 'page.ts'),
        dynamicPath !== cleanPath
            ? join(PROJECT_ROOT, 'src', 'app', dynamicPath, 'page.tsx')
            : null,
        join(PROJECT_ROOT, 'src', 'app', 'page.tsx')
    ].filter(Boolean) as string[]

    let filePath: string | null = null
    for (const tryPath of possiblePaths) {
        if (existsSync(tryPath)) {
            filePath = tryPath
            break
        }
    }

    if (!filePath) {
        const NotFound = (await import('@/app/not-found/page')).default
        return { component: createElement(NotFound), status: 404 }
    }

    try {
        const module = await import(`file://${filePath}`)
        return { component: createElement(module.default), status: 200 }
    } catch (error) {
        console.error('Error loading route:', error)
        const ErrorPage = (await import('@/app/error/page')).default
        return { component: createElement(ErrorPage), status: 500 }
    }
}