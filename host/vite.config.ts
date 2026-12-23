import { federation } from '@module-federation/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    strictPort: true,
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    federation({
      name: 'host',
      remotes: {
        feed: {
          type: 'module',
          name: 'feed',
          entry: 'http://localhost:3001/remoteEntry.js',
        },
        users: {
          type: 'module',
          name: 'users',
          entry: 'http://localhost:3002/remoteEntry.js',
        },
      },
      dts: false,
      shared: {
        react: { singleton: true },
        'react/': { singleton: true },
        'react-dom': { singleton: true },
        'react-dom/': { singleton: true },
      },
    }),
  ],
})
