/// <reference types="bun-types" />

import { Elysia } from 'elysia'
import { renderToReadableStream } from 'react-dom/server'
import Root from '../root'
import { resolveRoute } from '../shared/lib/router'

const IS_DEV = process.env.NODE_ENV !== 'production'

const app = new Elysia()
    .get('*', async ({ request }) => {
        const url = new URL(request.url)
        const pathname = url.pathname

        const { component, status, redirect } = await resolveRoute(pathname)

        if (redirect) {
            return new Response(null, {
                status: 302,
                headers: { Location: redirect }
            })
        }

        const metadata = {
            title: 'BIDILINK',
            description: 'Descubre oportunidades, impulsa tu negocio y conecta con el mundo.',
            author: 'Jair Manosalva',
            keywords: 'React, SSR, Bun',
            site_name: 'BIDILINK',
            site: 'https://bidilink.com',
            image: 'https://bidilink.com/og-image.jpg',
            url: 'https://bidilink.com',
            card: 'summary_large_image',
        };

        const html = (`
            <Root>
                <div id="root">${component}</div>
            </Root>
        `)

        const stream = await renderToReadableStream(html)

        return new Response(stream, {
            status,
            headers: {
                'Content-Type': 'text/html',
                'Cache-Control': IS_DEV ? 'no-cache' : 'public, max-age=3600'
            }
        })
    })
    .get('/output.css', () => Bun.file('./public/output.css'))
    .get('/client/entry.js', () => Bun.file('./public/client/entry.js'))
    .get('/favicon.ico', () => Bun.file('./public/favicon.ico'))
    .listen(3000)

console.log(`🚀 Mery listo en http://${app.server?.hostname}:${app.server?.port}`)