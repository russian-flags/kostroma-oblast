# @russian-flags/kostroma-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Kostroma Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Костромской_области) contains 12 cities. The package includes 12 flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. Reconstructions may differ in detail.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage

The city names in the preview link to the flag sources. The default image descriptions (`flagAlt`) are in [`src/settlements.ts`](./src/settlements.ts).

## Preview

| City | Flag | Size | slug |
| --- | --- | ---: | --- |
| [Buy](<https://commons.wikimedia.org/wiki/File:Flag_of_Buy_(Kostroma_oblast).svg>) | <img src="./assets/buy/index.svg" width="120" alt="Buy"> | 10.02 KB | `buy` |
| [Volgorechensk](<https://commons.wikimedia.org/wiki/File:Flag_of_Volgorechensk_(Kostroma_oblast).svg>) | <img src="./assets/volgorechensk/index.svg" width="120" alt="Volgorechensk"> | 1.11 KB | `volgorechensk` |
| [Galich](<https://commons.wikimedia.org/wiki/File:Flag_of_Galich_(Kostroma_oblast).png>) | <img src="./assets/galich/index.svg" width="120" alt="Galich"> | 3.00 KB | `galich` |
| [Kologriv](<https://commons.wikimedia.org/wiki/File:Flag_of_Kologriv_rayon_(Kostroma_oblast).png>) | <img src="./assets/kologriv/index.svg" width="120" alt="Kologriv"> | 2.42 KB | `kologriv` |
| [Kostroma](<https://commons.wikimedia.org/wiki/File:Flag_of_Kostroma_(Kostroma_Oblast).svg>) | <img src="./assets/kostroma/index.svg" width="120" alt="Kostroma"> | 45.53 KB | `kostroma` |
| [Makarev](<https://commons.wikimedia.org/wiki/File:Flag_of_Makariev_(Kostroma_oblast).png>) | <img src="./assets/makarev/index.svg" width="120" alt="Makarev"> | 951 bytes | `makarev` |
| [Manturovo](<https://commons.wikimedia.org/wiki/File:Flag_of_Manturovo_(Kostroma_oblast).png>) | <img src="./assets/manturovo/index.svg" width="120" alt="Manturovo"> | 9.07 KB | `manturovo` |
| [Nerekhta](<https://commons.wikimedia.org/wiki/File:Flag_of_Nerekhta_(Kostroma_oblast).png>) | <img src="./assets/nerekhta/index.svg" width="120" alt="Nerekhta"> | 941 bytes | `nerekhta` |
| [Neya](<https://commons.wikimedia.org/wiki/File:Flag_of_Neya_(Kostroma_oblast).png>) | <img src="./assets/neya/index.svg" width="120" alt="Neya"> | 2.11 KB | `neya` |
| [Soligalich](<https://commons.wikimedia.org/wiki/File:Flag_of_Soligalich_rayon_(Kostroma_oblast).png>) | <img src="./assets/soligalich/index.svg" width="120" alt="Soligalich"> | 2.73 KB | `soligalich` |
| [Chukhloma](<https://commons.wikimedia.org/wiki/File:Flag_of_Chukhloma_(Kostroma_oblast).png>) | <img src="./assets/chukhloma/index.svg" width="120" alt="Chukhloma"> | 587 bytes | `chukhloma` |
| [Sharya](<https://commons.wikimedia.org/wiki/File:Flag_of_Sharya_(Kostroma_oblast).png>) | <img src="./assets/sharya/index.svg" width="120" alt="Sharya"> | 1.09 KB | `sharya` |

## Features

- Metadata and SVG flags for 12 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

After publication to npm:

```bash
npm install @russian-flags/kostroma-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/kostroma-oblast
```

## Quick Start

```js
import { loadFlag, settlements } from "@russian-flags/kostroma-oblast";

console.log(settlements[0]);
// {
//   "slug": "buy",
//   "code": "BUY",
//   "nameRu": "Буй",
//   "nameEn": "Buy",
//   "flagAlt": "Флаг городского округа город Буй",
//   "aliases": []
// }

const image = await loadFlag("kostroma", {
  alt: "Flag of Kostroma",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import flagUrl from "@russian-flags/kostroma-oblast/flags/kostroma";
import svgUrl from "@russian-flags/kostroma-oblast/svg/kostroma";

console.log(flagUrl);
console.log(svgUrl);
```

The extension variant is supported too:

```js
import flagUrl from "@russian-flags/kostroma-oblast/flags/kostroma.svg";
import svgUrl from "@russian-flags/kostroma-oblast/svg/kostroma.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

After publication, the package can also serve SVG files through an npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/kostroma-oblast@0.1.0/dist/flags/kostroma.svg" alt="Flag of Kostroma" />
```

## City Lookup

Most functions accept:

- slug: `"sharya"`;
- code: `"SHARYA"`;
- Russian name: `"Шарья"`;
- English name: `"Sharya"`;
- alias: `"Sharya"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/kostroma-oblast";

console.log(settlements.length); // 12
console.log(settlementSlugs.includes("kostroma")); // true

console.log(resolveSettlementSlug("KOSTROMA")); // "kostroma"
console.log(resolveSettlementSlug("Кострома")); // "kostroma"
console.log(resolveSettlementSlug("SHARYA")); // "sharya"
console.log(resolveSettlementSlug("Sharya")); // "sharya"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/kostroma-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("kostroma");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/kostroma-oblast";
```

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/kostroma-oblast>
- Issues: <https://github.com/russian-flags/kostroma-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
