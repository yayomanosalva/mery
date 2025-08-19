// src/root.tsx
import { createElement } from 'react'

interface RootProps {
    children: React.ReactNode
}

export default function Root({ children }: RootProps) {
    return (
        <html lang="es">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Mery</title>
                <link rel="stylesheet" href="/output.css" />
                <script
                    dangerouslySetInnerHTML={{
                        __html: `window.__ENV__ = ${JSON.stringify({
                            API_URL: process.env.API_URL,
                            NODE_ENV: process.env.NODE_ENV
                        })}`
                    }}
                />
            </head>
            <body className="antialiased">
                {children}
            </body>
        </html>
    )
}