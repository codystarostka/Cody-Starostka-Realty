import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The homepage is a plain HTML page at public/index.html.
// The blog and team pages are now plain HTML too (see pages-src/build.mjs); app.html is no longer served.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: 'app.html',
    },
  },
})
