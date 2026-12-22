import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "buy",
    "code": "BUY",
    "nameRu": "Буй",
    "nameEn": "Buy",
    "flagAlt": "Флаг городского округа город Буй",
    "aliases": []
  },
  {
    "slug": "volgorechensk",
    "code": "VOLGORECHENSK",
    "nameRu": "Волгореченск",
    "nameEn": "Volgorechensk",
    "flagAlt": "Флаг городского округа город Волгореченск",
    "aliases": []
  },
  {
    "slug": "galich",
    "code": "GALICH",
    "nameRu": "Галич",
    "nameEn": "Galich",
    "flagAlt": "Флаг городского округа город Галич",
    "aliases": []
  },
  {
    "slug": "kologriv",
    "code": "KOLOGRIV",
    "nameRu": "Кологрив",
    "nameEn": "Kologriv",
    "flagAlt": "Флаг Кологривского муниципального района",
    "aliases": []
  },
  {
    "slug": "kostroma",
    "code": "KOSTROMA",
    "nameRu": "Кострома",
    "nameEn": "Kostroma",
    "flagAlt": "Флаг муниципального образования города Костромы",
    "aliases": []
  },
  {
    "slug": "makarev",
    "code": "MAKAREV",
    "nameRu": "Макарьев",
    "nameEn": "Makarev",
    "flagAlt": "Флаг Макарьевского муниципального района",
    "aliases": []
  },
  {
    "slug": "manturovo",
    "code": "MANTUROVO",
    "nameRu": "Мантурово",
    "nameEn": "Manturovo",
    "flagAlt": "Флаг городского округа город Мантурово",
    "aliases": []
  },
  {
    "slug": "nerekhta",
    "code": "NEREKHTA",
    "nameRu": "Нерехта",
    "nameEn": "Nerekhta",
    "flagAlt": "Флаг муниципального района город Нерехта и Нерехтский район",
    "aliases": []
  },
  {
    "slug": "neya",
    "code": "NEYA",
    "nameRu": "Нея",
    "nameEn": "Neya",
    "flagAlt": "Флаг Нейского муниципального округа",
    "aliases": []
  },
  {
    "slug": "soligalich",
    "code": "SOLIGALICH",
    "nameRu": "Солигалич",
    "nameEn": "Soligalich",
    "flagAlt": "Флаг Солигаличского муниципального района",
    "aliases": []
  },
  {
    "slug": "chukhloma",
    "code": "CHUKHLOMA",
    "nameRu": "Чухлома",
    "nameEn": "Chukhloma",
    "flagAlt": "Флаг Чухломского муниципального района",
    "aliases": []
  },
  {
    "slug": "sharya",
    "code": "SHARYA",
    "nameRu": "Шарья",
    "nameEn": "Sharya",
    "flagAlt": "Флаг городского округа город Шарья",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
