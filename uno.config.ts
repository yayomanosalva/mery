// uno.config.ts
import { defineConfig, presetWind, presetIcons } from 'unocss'

export default defineConfig({
    presets: [
        presetWind(),
        presetIcons({
            scale: 1.2,
            extraProperties: { display: 'inline-block' }
        })
    ],
    shortcuts: {
        'btn': 'px-4 py-2 rounded font-semibold bg-blue-600 text-white hover:bg-blue-700 transition',
        'btn-outline': 'px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 transition',
        'card': 'rounded-lg border bg-white shadow-md p-6 dark:bg-gray-800 dark:border-gray-700'
    },
    theme: {
        colors: {
            'gray': {
                '50': '#f9fafb', '100': '#f3f4f6', '200': '#e5e7eb',
                '300': '#d1d5db', '400': '#9ca3af', '500': '#6b7280',
                '600': '#4b5563', '700': '#374151', '800': '#1f2937', '900': '#111827'
            }
        }
    }
})