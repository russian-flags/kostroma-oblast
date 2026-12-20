import type { FlagModule, SettlementSlug } from "./types.js";

export const flagLoaders = Object.freeze({
  "buy": () => import("./loaders/buy.js") as Promise<FlagModule>,
  "volgorechensk": () => import("./loaders/volgorechensk.js") as Promise<FlagModule>,
  "galich": () => import("./loaders/galich.js") as Promise<FlagModule>,
  "kologriv": () => import("./loaders/kologriv.js") as Promise<FlagModule>,
  "kostroma": () => import("./loaders/kostroma.js") as Promise<FlagModule>,
  "makarev": () => import("./loaders/makarev.js") as Promise<FlagModule>,
  "manturovo": () => import("./loaders/manturovo.js") as Promise<FlagModule>,
  "nerekhta": () => import("./loaders/nerekhta.js") as Promise<FlagModule>,
  "neya": () => import("./loaders/neya.js") as Promise<FlagModule>,
  "soligalich": () => import("./loaders/soligalich.js") as Promise<FlagModule>,
  "chukhloma": () => import("./loaders/chukhloma.js") as Promise<FlagModule>,
  "sharya": () => import("./loaders/sharya.js") as Promise<FlagModule>,
}) as Readonly<Record<SettlementSlug, () => Promise<FlagModule>>>;
