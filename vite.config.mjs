import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { createRequire } from 'module'

const require = createRequire(import.meta.url)

function localApiPlugin(mode) {
    const env = loadEnv(mode, process.cwd(), '')
    if (env.YOUTUBE_API_KEY && !process.env.YOUTUBE_API_KEY) {
        process.env.YOUTUBE_API_KEY = env.YOUTUBE_API_KEY
    }
    return {
        name: 'local-api-proxy',
        configureServer(server) {
            server.middlewares.use('/api/youtube-search', (req, res) => {
                const handler = require('./api/youtube-search.js')
                handler(req, res)
            })
        },
    }
}

export default defineConfig(({ mode }) => ({
    plugins: [
        tailwindcss(),
        localApiPlugin(mode),
    ],
}))