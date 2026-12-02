// `npm run control`: the same RSC entry as a plain SSR build, without plugin-rsc.
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    ssr: './src/entry.rsc.jsx',
    outDir: 'dist/control',
  },
})
