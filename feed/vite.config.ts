import { federation } from '@module-federation/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    port: 3001,
    origin: loadEnv(mode, process.cwd()).VITE_APP_ORIGIN,
    strictPort: true,
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    federation({
      name: 'feed',
      filename: 'remoteEntry.js',
      exposes: {
        './feed': './src/pages/feed.tsx',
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
}))
