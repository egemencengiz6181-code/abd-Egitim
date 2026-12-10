import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    // Prerender, her sayfanın JS chunk'ını <link rel="modulepreload"> ile önceden yüklemek için manifest'i okur
    manifest: !isSsrBuild,
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            manualChunks: {
              motion: ['framer-motion'],
              router: ['react-router-dom'],
            },
          },
        },
  },
}))
