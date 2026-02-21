import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { reactRouterDevTools } from 'react-router-devtools'
import { defineConfig, loadEnv } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      reactRouterDevTools(),
      tailwindcss(),
      reactRouter(),
      tsconfigPaths(),
    ],
    server: {
      host: '0.0.0.0',
      port: Number(env.PORT) || 3000,
      allowedHosts: env.HOSTNAME ? [env.HOSTNAME] : ['localhost'],
    },
    ssr: {
      noExternal: ['@tma.js/init-data-node'],
      resolve: {
        conditions: ['node', 'default'],
      },
    },
    optimizeDeps: {
      exclude: ['@tma.js/init-data-node'],
    },
  }
})
