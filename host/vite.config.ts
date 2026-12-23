import { federation } from '@module-federation/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const {
    VITE_SERVER_BASE_URL: serverBaseURL,
    VITE_FEED_REMOTE_URL: feedRemoteURL,
    VITE_USERS_REMOTE_URL: usersRemoteURL,
  } = loadEnv(mode, process.cwd())

  if (!serverBaseURL || !feedRemoteURL || !usersRemoteURL) {
    throw new Error('Set VITE_SERVER_BASE_URL, VITE_FEED_REMOTE_URL, and VITE_USERS_REMOTE_URL for Host.')
  }

  return {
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
            entry: feedRemoteURL,
          },
          users: {
            type: 'module',
            name: 'users',
            entry: usersRemoteURL,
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
  }
})
