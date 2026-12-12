import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Disabled: @vitejs/devtools-vite's inspect-cache cleanup races with
  // Windows file locks and crashes `npm run dev` (ENOTEMPTY / EPERM on
  // node_modules/.vite/devtools/inspect/*.bin). Re-enable once the
  // upstream plugin handles Windows reliably.
  devtools: false,
  plugins: [react()],
})
