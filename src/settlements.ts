import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "buy",
    "code": "BUY",
    "nameRu": "Буй",
    "nameEn": "Buy",
    "aliases": []
  },
  {
    "slug": "volgorechensk",
    "code": "VOLGORECHENSK",
    "nameRu": "Волгореченск",
    "nameEn": "Volgorechensk",
    "aliases": []
  },
  {
    "slug": "galich",
    "code": "GALICH",
    "nameRu": "Галич",
    "nameEn": "Galich",
    "aliases": []
  },
  {
    "slug": "kologriv",
    "code": "KOLOGRIV",
    "nameRu": "Кологрив",
    "nameEn": "Kologriv",
    "aliases": []
  },
  {
    "slug": "kostroma",
    "code": "KOSTROMA",
    "nameRu": "Кострома",
    "nameEn": "Kostroma",
    "aliases": []
  },
  {
    "slug": "makarev",
    "code": "MAKAREV",
    "nameRu": "Макарьев",
    "nameEn": "Makarev",
    "aliases": []
  },
  {
    "slug": "manturovo",
    "code": "MANTUROVO",
    "nameRu": "Мантурово",
    "nameEn": "Manturovo",
    "aliases": []
  },
  {
    "slug": "nerekhta",
    "code": "NEREKHTA",
    "nameRu": "Нерехта",
    "nameEn": "Nerekhta",
    "aliases": []
  },
  {
    "slug": "neya",
    "code": "NEYA",
    "nameRu": "Нея",
    "nameEn": "Neya",
    "aliases": []
  },
  {
    "slug": "soligalich",
    "code": "SOLIGALICH",
    "nameRu": "Солигалич",
    "nameEn": "Soligalich",
    "aliases": []
  },
  {
    "slug": "chukhloma",
    "code": "CHUKHLOMA",
    "nameRu": "Чухлома",
    "nameEn": "Chukhloma",
    "aliases": []
  },
  {
    "slug": "sharya",
    "code": "SHARYA",
    "nameRu": "Шарья",
    "nameEn": "Sharya",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
