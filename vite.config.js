import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The homepage is a plain HTML page at public/index.html.
// app.html loads the React app for /blog, /axon-group and /west-michigan.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: 'app.html',
    },
  },
})
