import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'node:path'
import dotenv from 'dotenv'

dotenv.config()

// https://vite.dev/config/
export default defineConfig(() => {
  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.join(import.meta.dirname, "./src")
      }
    },
    //  Resolves 'Loading module from <base-url> was blocked because of a disallowed MIME type (“text/html”).'
    //  https://github.com/vitejs/vite/discussions/13910#discussioncomment-6832557
    base: process.env.VITE_NODE_ENV == "production" 
    ? "https://lazarusengine.xyz/"
    : "/"

  }
})
