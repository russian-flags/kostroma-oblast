# @russian-flags/kostroma-oblast

[English version](./README.en.md)

ESM-коллекция SVG-флагов городов Костромской области. Пакет можно использовать как npm-зависимость в JavaScript/TypeScript-проекте или как подключаемый набор SVG-файлов и ленивых загрузчиков.

[Список городов Костромской области](https://ru.wikipedia.org/wiki/Города_Костромской_области) содержит 12 записей. В пакет включено флагов — 12. Посёлки и сёла исключены.

Для части городов указан флаг округа или района. Статус и источники приведены в [реестре](assets/sources.json). Реконструкции могут отличаться от оригиналов в деталях.

Файлы находятся в `assets/<slug>/index.svg`; при сборке их копии попадают в `dist/flags/<slug>.svg`.

## Состав коллекции

Данные о муниципальном образовании и ссылки на исходные изображения приведены для каждого флага.

Итоговые флаги хранятся в `assets/<slug>/index.svg`. Ссылки на источники и этапы обработки указаны в [реестре](assets/sources.json).

## Превью

| Город | Флаг | slug |
| --- | --- | --- |
| Буй | <img src="./assets/buy/index.svg" width="120" alt="Буй"> | `buy` |
| Волгореченск | <img src="./assets/volgorechensk/index.svg" width="120" alt="Волгореченск"> | `volgorechensk` |
| Галич | <img src="./assets/galich/index.svg" width="120" alt="Галич"> | `galich` |
| Кологрив | <img src="./assets/kologriv/index.svg" width="120" alt="Кологрив"> | `kologriv` |
| Кострома | <img src="./assets/kostroma/index.svg" width="120" alt="Кострома"> | `kostroma` |
| Макарьев | <img src="./assets/makarev/index.svg" width="120" alt="Макарьев"> | `makarev` |
| Мантурово | <img src="./assets/manturovo/index.svg" width="120" alt="Мантурово"> | `manturovo` |
| Нерехта | <img src="./assets/nerekhta/index.svg" width="120" alt="Нерехта"> | `nerekhta` |
| Нея | <img src="./assets/neya/index.svg" width="120" alt="Нея"> | `neya` |
| Солигалич | <img src="./assets/soligalich/index.svg" width="120" alt="Солигалич"> | `soligalich` |
| Чухлома | <img src="./assets/chukhloma/index.svg" width="120" alt="Чухлома"> | `chukhloma` |
| Шарья | <img src="./assets/sharya/index.svg" width="120" alt="Шарья"> | `sharya` |

## Возможности

- Метаданные и SVG-флаги городов в каталоге (12).
- ESM-сборка с TypeScript-типами.
- Ленивые загрузчики для каждого флага.
- Поиск флага по slug, коду, русскому/английскому названию или alias.
- Прямой импорт SVG-файлов через `flags/<slug>` или `svg/<slug>`.

## Установка

После публикации в npm:

```bash
npm install @russian-flags/kostroma-oblast
```

Для локальной проверки из другого проекта:

```bash
npm install /path/to/kostroma-oblast
```

## Быстрый старт

```js
import { loadFlag, settlements } from "@russian-flags/kostroma-oblast";

console.log(settlements[0]);
// {
//   "slug": "buy",
//   "code": "BUY",
//   "nameRu": "Буй",
//   "nameEn": "Buy",
//   "aliases": []
// }

const image = await loadFlag("kostroma", {
  alt: "Флаг города Кострома",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` — алиас для `loadFlagImage`. Функция лениво импортирует модуль нужного флага, создаёт `<img>` и по умолчанию задаёт `loading="lazy"` и `decoding="async"`.

API создания изображений (`loadFlag`, `loadFlagImage`, `createFlagImage`) рассчитан на браузер и требует глобальный `Image`/DOM. Метаданные и функции поиска можно использовать в Node.js без DOM.

## Подключение SVG напрямую

```js
import flagUrl from "@russian-flags/kostroma-oblast/flags/kostroma";
import svgUrl from "@russian-flags/kostroma-oblast/svg/kostroma";

console.log(flagUrl);
console.log(svgUrl);
```

Вариант с расширением тоже поддерживается:

```js
import flagUrl from "@russian-flags/kostroma-oblast/flags/kostroma.svg";
import svgUrl from "@russian-flags/kostroma-oblast/svg/kostroma.svg";
```

`flags/<slug>` и `svg/<slug>` указывают на один и тот же файл внутри пакета:

```text
dist/flags/<slug>.svg
```

Default-импорт SVG возвращает URL-строку и требует сборщик с поддержкой SVG-ассетов, например Vite, webpack или Parcel. Нативный Node.js не импортирует `.svg` как JavaScript-модуль; для него используйте API метаданных или обычный путь к файлу.

После публикации пакет также можно использовать как источник SVG через npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/kostroma-oblast@0.1.0/dist/flags/kostroma.svg" alt="Флаг города Кострома" />
```

## Поиск города

В большинство функций можно передавать:

- slug: `"sharya"`;
- код: `"SHARYA"`;
- русское название: `"Шарья"`;
- английское название: `"Sharya"`;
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

Ввод нормализуется: пробелы по краям удаляются, регистр не важен, `ё` считается как `е`, пробелы и `_` заменяются на `-`.

## Preload

`preloadFlag` запускает загрузку модуля SVG без ожидания результата. Это удобно на `hover`, `focus` или перед появлением строки во viewport.

```js
import { preloadFlag } from "@russian-flags/kostroma-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("kostroma");
});
```

Неизвестные значения игнорируются и не выбрасывают ошибку.

## API

| Экспорт | Описание |
| --- | --- |
| `settlements` | Массив метаданных `{ slug, code, nameRu, nameEn, aliases }`. |
| `settlementSlugs` | Массив всех доступных slug. |
| `normalizeSettlementInput(input)` | Нормализует пользовательский ввод перед поиском. |
| `resolveSettlementSlug(input)` | Возвращает slug по slug, коду, названию или alias. |
| `getFlagModuleLoader(input)` | Возвращает ленивый загрузчик модуля флага или `undefined`. |
| `loadFlagModule(input)` | Лениво импортирует модуль флага. Бросает ошибку для неизвестного значения. |
| `loadFlagImage(input, options)` | В браузере загружает флаг и возвращает `HTMLImageElement`; отклоняет Promise для неизвестного значения. |
| `loadFlag(input, options)` | Алиас для `loadFlagImage` с тем же поведением. |
| `preloadFlag(input)` | Запускает загрузку модуля без ожидания результата. |
| `createFlagImage(src, defaultAlt, options)` | Создаёт и настраивает `<img>` для SVG-флага. |

## Типы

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

## Демо

```bash
cd examples
npm install
npm run dev
```

Vite откроет страницу примера в браузере. В отличие от npm API пакета, пример отображает SVG напрямую из `assets`.

## Разработка

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Сборка:

1. `scripts/build-source.js` читает `src/settlements.ts`, проверяет `assets/<slug>/index.svg` и генерирует TypeScript-исходники.
2. `scripts/build.js` собирает JavaScript через `esbuild` и копирует SVG в `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` генерирует `.d.ts` в `dist`.

Чтобы обновить флаг, замените файл `assets/<slug>/index.svg` и запустите `npm run build`. Сохраните у SVG атрибуты `xmlns="http://www.w3.org/2000/svg"` и `viewBox`: они нужны для проверки и масштабирования.

Каталог `examples/` исключён из npm-пакета через поле `files` в `package.json` и дополнительно через `.npmignore`.

## Репозиторий

- GitHub: <https://github.com/russian-flags/kostroma-oblast>
- Issues: <https://github.com/russian-flags/kostroma-oblast/issues>

## Лицензия

Код пакета распространяется по лицензии MIT. SVG-флаги изображают официальные муниципальные символы и не лицензируются этим пакетом на условиях MIT. Использование названий, эмблем и официальных символов может регулироваться отдельно; подробности см. в [LICENSE](./LICENSE).
