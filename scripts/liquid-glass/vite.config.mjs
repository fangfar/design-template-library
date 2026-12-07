import { fileURLToPath } from 'node:url'
import tailwind from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { generateAiFiles } from '../scripts/ai-files.ts'

const path = relative => fileURLToPath(new URL(relative, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwind(), { name: 'liquid-glass-reference-docs', buildStart: generateAiFiles }],
  publicDir: false,
  resolve: { alias: { '@': path('../src') } },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    __LIQUID_GLASS_COMMIT__: JSON.stringify(process.env.LIQUID_GLASS_REFERENCE_COMMIT),
  },
  build: {
    lib: {
      entry: path('./entry.jsx'),
      name: 'LiquidGlassReference',
      formats: ['iife'],
      fileName: () => 'reference.js',
      cssFileName: 'preview',
    },
    outDir: 'template-reference-assets',
    license: { fileName: 'third-party.md' },
  },
})
