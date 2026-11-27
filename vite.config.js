import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import seoPlugin from './seo/seoPlugin.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    seoPlugin(),
    {
      // Runs the same handler as api/chat.js so `npm run dev` behaves like Vercel.
      // Reads OPENROUTER_API_KEY from .env.local (server-side only, never bundled).
      name: 'dev-api-chat',
      configureServer(server) {
        const env = loadEnv(server.config.mode, process.cwd(), '')
        server.middlewares.use('/api/chat', async (req, res) => {
          try {
            const { handleChat } = await server.ssrLoadModule('/api/_proxy.js')
            await handleChat(req, res, env)
          } catch (err) {
            console.error('[api/chat]', err)
            res.statusCode = 500
            res.end(JSON.stringify({ error: 'Server error' }))
          }
        })
      }
    },
    {
      name: 'blog-route-rewrite',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url) {
            const urlPath = req.url.split('?')[0]
            if (urlPath === '/blog' || urlPath === '/blog/') {
              req.url = '/blog/index.html'
              return next()
            }
            if (urlPath.startsWith('/blog/')) {
              const publicBasePath = path.resolve(__dirname, 'public')
              const requestedFile = path.join(publicBasePath, urlPath)
              if (!fs.existsSync(requestedFile)) {
                if (fs.existsSync(`${requestedFile}.html`)) {
                  req.url = `${urlPath}.html`
                } else if (fs.existsSync(path.join(requestedFile, 'index.html'))) {
                  req.url = path.join(urlPath, 'index.html').replace(/\\/g, '/')
                }
              }
            }
          }
          next()
        })
      }
    }
  ],
  build: {
    target: 'es2020',
    cssMinify: true,
    rollupOptions: {
      output: {
        // stable vendor chunks cache across deploys
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true
  }
})
