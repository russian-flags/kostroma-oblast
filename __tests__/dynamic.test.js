import assert from "node:assert/strict";
import {
  getFlagModuleLoader,
  loadFlag,
  loadFlagImage,
  loadFlagModule,
  preloadFlag,
} from "../dist/dynamic.js";
import { settlements } from "../dist/index.js";
import { installTestImage } from "./helpers/test-image.js";

const ImageCtor = installTestImage();

assert.equal(loadFlag, loadFlagImage);

const cityLoader = getFlagModuleLoader("kostroma");
assert.equal(typeof cityLoader, "function");
assert.equal(getFlagModuleLoader(" KOSTROMA "), cityLoader);
assert.equal(getFlagModuleLoader("Кострома"), cityLoader);
assert.equal(getFlagModuleLoader("SHARYA"), getFlagModuleLoader("sharya"));
assert.equal(getFlagModuleLoader("Sharya"), getFlagModuleLoader("sharya"));
assert.equal(getFlagModuleLoader("unknown"), undefined);

assert.doesNotThrow(() => preloadFlag("kostroma"));
assert.doesNotThrow(() => preloadFlag("unknown"));

const cityModule = await loadFlagModule("Kostroma");
assert.equal(cityModule.default, cityModule.createImage);
assert.equal(typeof cityModule.createImage, "function");
assert.ok(cityModule.src.endsWith("/flags/kostroma.svg"));

const moduleImage = cityModule.createImage({ className: "module-image" });
assert.ok(moduleImage instanceof ImageCtor);
assert.equal(moduleImage.className, "module-image");
assert.ok(moduleImage.src.endsWith("/flags/kostroma.svg"));

const loadedImage = await loadFlagImage("KOSTROMA", {
  alt: "Lazy Kostroma",
  className: "loaded-image",
});
assert.ok(loadedImage instanceof ImageCtor);
assert.equal(loadedImage.alt, "Lazy Kostroma");
assert.equal(loadedImage.className, "loaded-image");
assert.equal(loadedImage.loading, "lazy");
assert.equal(loadedImage.decoding, "async");
assert.ok(loadedImage.src.endsWith("/flags/kostroma.svg"));

const aliasImage = await loadFlag("Sharya", { alt: "Alias Sharya" });
assert.ok(aliasImage instanceof ImageCtor);
assert.equal(aliasImage.alt, "Alias Sharya");

await assert.rejects(
  () => loadFlagModule("unknown"),
  /Unknown Kostroma Oblast settlement: unknown/
);
await assert.rejects(
  () => loadFlagImage("unknown"),
  /Unknown Kostroma Oblast settlement: unknown/
);

for (const { slug, code, nameRu, flagAlt } of settlements) {
  const mod = await loadFlagModule(code);
  assert.equal(mod, await loadFlagModule(nameRu));
  assert.ok(mod.src.endsWith("/flags/" + slug + ".svg"));
  const image = await loadFlag(slug);
  assert.equal(image.src, mod.src);
  assert.match(flagAlt, /^Флаг(?: |: )\S/);
  assert.equal(image.alt, flagAlt);
}
