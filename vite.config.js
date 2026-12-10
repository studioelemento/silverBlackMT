import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const siteUrl = (process.env.VITE_SITE_URL || 'https://www.silverbackev.com').replace(
  /\/$/,
  '',
)

function injectSiteMeta() {
  return {
    name: 'inject-site-meta',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), injectSiteMeta()],
})
