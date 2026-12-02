// RSC entry: a server handler that loads debugging helpers in development only.
import { renderToReadableStream } from '@vitejs/plugin-rsc/rsc'

export default async function handler() {
  // Dead in a production build: Vite replaces import.meta.env.DEV with false.
  // `if (false)` fails the same way.
  if (import.meta.env.DEV) {
    const { devTools } = await import('./debug.js')
    console.log(devTools)
  }
  return renderToReadableStream(<p>hello</p>)
}
