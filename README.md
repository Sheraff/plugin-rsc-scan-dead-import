# @vitejs/plugin-rsc: the scan build resolves an `import()` in dead code

Reproduction for https://github.com/vitejs/vite-plugin-react/issues/1606.

Plain `@vitejs/plugin-rsc`, no framework. The RSC entry loads a debug module with `import()` in development only.
That module imports a package that ships a `development` export only.

```
src/entry.rsc.jsx  if (import.meta.env.DEV) { await import('./debug.js') }
src/debug.js       export { devTools } from 'dev-only-pkg'
dev-only-pkg/      "exports": { ".": { "development": "./index.js" } }
```

## Run

```sh
npm install
npm run repro    # vite build with plugin-rsc: fails at [1/5]
npm run control  # the same entry as a plain SSR build, no plugin-rsc: builds
```

## Actual

`npm run repro` exits 1 in the scan step:

```
[1/5] analyze client references...
[plugin rsc:virtual-client-package]
Error: Errored while resolving "dev-only-pkg" in `this.resolve`. Got plugin `rolldown:vite-resolve` threw an error

Caused by:
    "." is not exported under the conditions ["react-server", "module", "node", "production", "import"] from package .../node_modules/dev-only-pkg
```

`if (false)` instead of `if (import.meta.env.DEV)` fails the same way.

## Expected

The build succeeds, like `npm run control`, whose output has no trace of `dev-only-pkg`: the branch is dead, so
`./debug.js` is never loaded.

Versions: @vitejs/plugin-rsc 0.5.41, vite 8.4.1, @vitejs/plugin-react 6.3.1, react 19.3.1, Node 26.12.1.
