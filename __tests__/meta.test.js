import assert from "node:assert/strict";
import {
  normalizeSettlementInput,
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "../dist/meta.js";

assert.ok(Object.isFrozen(settlements), "settlements should be frozen");
assert.ok(Object.isFrozen(settlementSlugs), "settlementSlugs should be frozen");
assert.equal(settlements.length, 12);
assert.equal(settlementSlugs.length, settlements.length);
assert.deepEqual(
  settlementSlugs,
  settlements.map((settlement) => settlement.slug)
);
assert.equal(new Set(settlementSlugs).size, settlementSlugs.length);

assert.deepEqual(settlementSlugs, [
  "buy",
  "volgorechensk",
  "galich",
  "kologriv",
  "kostroma",
  "makarev",
  "manturovo",
  "nerekhta",
  "neya",
  "soligalich",
  "chukhloma",
  "sharya"
]);

assert.equal(normalizeSettlementInput("  KOSTROMA  "), "kostroma");
assert.equal(normalizeSettlementInput("SHARYA"), "sharya");
assert.equal(normalizeSettlementInput("Ёлка_Тест"), "елка-тест");

for (const settlement of settlements) {
  assert.equal(typeof settlement.nameRu, "string");
  assert.equal(typeof settlement.nameEn, "string");
  assert.ok(Array.isArray(settlement.aliases), "settlement aliases should be an array");
  assert.equal(resolveSettlementSlug(settlement.slug), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.code), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameRu), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameEn), settlement.slug);
  for (const alias of settlement.aliases) {
    assert.equal(resolveSettlementSlug(alias), settlement.slug);
  }
}

assert.equal(resolveSettlementSlug(" Кострома "), "kostroma");
assert.equal(resolveSettlementSlug("KOSTROMA"), "kostroma");
assert.equal(resolveSettlementSlug("SHARYA"), "sharya");
assert.equal(resolveSettlementSlug("Шарья"), "sharya");
assert.equal(resolveSettlementSlug("Sharya"), "sharya");
assert.equal(resolveSettlementSlug("unknown"), undefined);
