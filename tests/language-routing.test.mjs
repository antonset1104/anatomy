import assert from "node:assert/strict";
import test from "node:test";
import { locales, localizedPathname } from "../app/i18n/config.ts";

test("locale switcher lists all six official UN languages first-class", () => {
  assert.deepEqual(
    locales.filter((locale) => locale.isUNOfficialLanguage).map((locale) => locale.code).sort(),
    ["ar", "en", "es", "fr", "ru", "zh"],
  );
});

test("changing locale preserves the current route", () => {
  assert.equal(localizedPathname("/en/organ/heart", "zh"), "/zh/organ/heart");
  assert.equal(localizedPathname("/id/systems/cardiovascular/", "ar"), "/ar/systems/cardiovascular/");
  assert.equal(localizedPathname("/", "fr"), "/fr/");
  assert.equal(localizedPathname("/en/organ/heart", "unknown"), "/en/organ/heart");
});
