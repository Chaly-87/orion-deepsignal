import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

/** Inline do CSS principal no HTML: elimina o pedido render-blocking. */
function inlineCss(): Plugin {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const html = bundle['index.html']
      if (!html || html.type !== 'asset') return
      let source = String(html.source)
      for (const [fileName, item] of Object.entries(bundle)) {
        if (item.type === 'asset' && fileName.endsWith('.css')) {
          const css = String(item.source)
          const linkRe = new RegExp(`<link[^>]*href="[^"]*${fileName.split('/').pop()}"[^>]*>`)
          if (linkRe.test(source)) {
            source = source.replace(linkRe, `<style>${css}</style>`)
            delete bundle[fileName]
          }
        }
      }
      html.source = source
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), inlineCss()],
  build: {
    target: 'es2020',
    sourcemap: false,
    cssCodeSplit: true,
    reportCompressedSize: false,
    chunkSizeWarningLimit: 700,
  },
})
