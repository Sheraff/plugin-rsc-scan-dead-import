// Minimal SSR entry (not involved in the bug).
import { createFromReadableStream } from '@vitejs/plugin-rsc/ssr'

export function decode(stream) {
  return createFromReadableStream(stream)
}
