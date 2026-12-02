import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `npm run build:artifact` builds a copy that runs from any folder (relative asset paths),
// for the private preview on claude.ai. The normal build serves from the site root.
const artifact = process.env.BUILD_TARGET === 'artifact'

// Inside a Figma Code Layer the dev server must use the port and host Figma gives it, and accept requests
// for the preview's public address. Outside Figma nothing changes.
const figma = Boolean(process.env.FIGMA)
const previewHost = process.env.FIGMA_PUBLIC_URL ? new URL(process.env.FIGMA_PUBLIC_URL).hostname : undefined

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: artifact ? './' : '/',
  define: { 'import.meta.env.VITE_ARTIFACT': JSON.stringify(artifact) },
  server: figma
    ? {
        port: Number(process.env.PORT),
        host: process.env.FIGMA_DEV_SERVER_HOST || '0.0.0.0',
        strictPort: true,
        allowedHosts: previewHost ? [previewHost] : undefined,
      }
    : undefined,
})
