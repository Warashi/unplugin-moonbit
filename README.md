# @warashi/unplugin-moonbit

[![NPM version](https://img.shields.io/npm/v/@warashi/unplugin-moonbit?color=a1b858&label=)](https://www.npmjs.com/package/@warashi/unplugin-moonbit)

Unplugin plugin for MoonBit projects. Supports both JS and WASM-GC backends.

This project is highly inspired by [vite-plugin-moonbit](https://github.com/mizchi/vite-plugin-moonbit).

## Features

- Import resolution via `mbt:` prefix
- JS and WASM-GC backend support

## Install

```bash
npm i @warashi/unplugin-moonbit
```

<details>
<summary>Vite</summary><br>

```ts
// vite.config.ts
import Moonbit from '@warashi/unplugin-moonbit/vite'

export default defineConfig({
  plugins: [
    Moonbit({ /* options */ }),
  ],
})
```

<br></details>

<details>
<summary>Rollup</summary><br>

```ts
// rollup.config.js
import Moonbit from '@warashi/unplugin-moonbit/rollup'

export default {
  plugins: [
    Moonbit({ /* options */ }),
  ],
}
```

<br></details>

<details>
<summary>Webpack</summary><br>

```ts
// webpack.config.js
module.exports = {
  /* ... */
  plugins: [
    require('@warashi/unplugin-moonbit/webpack')({ /* options */ })
  ]
}
```

<br></details>

<details>
<summary>Nuxt</summary><br>

```ts
// nuxt.config.js
export default defineNuxtConfig({
  modules: [
    ['@warashi/unplugin-moonbit/nuxt', { /* options */ }],
  ],
})
```

> This module works for both Nuxt 2 and [Nuxt Vite](https://github.com/nuxt/vite)

<br></details>

<details>
<summary>Vue CLI</summary><br>

```ts
// vue.config.js
module.exports = {
  configureWebpack: {
    plugins: [
      require('@warashi/unplugin-moonbit/webpack')({ /* options */ }),
    ],
  },
}
```

<br></details>

<details>
<summary>esbuild</summary><br>

```ts
// esbuild.config.js
import { build } from 'esbuild'
import Moonbit from '@warashi/unplugin-moonbit/esbuild'

build({
  plugins: [Moonbit()],
})
```

<br></details>
