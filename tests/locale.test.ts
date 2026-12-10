import assert from "node:assert/strict";
import test from "node:test";
import { resolveLocale } from "../src/i18n/locale.ts";

test("matches exact app locales and regional browser languages", () => {
  for (const [browser, expected] of [
    ["en-US", "en"], ["ja-JP", "ja"], ["ar-EG", "ar"],
    ["es-MX", "es-419"], ["es-AR", "es-419"], ["es-ES", "es-ES"],
    ["es", "es-ES"], ["pt-BR", "pt-BR"], ["pt-AO", "pt-PT"],
    ["pt", "pt-PT"], ["ZH_tw", "zh-Hant"], ["zh-HK", "zh-Hant"],
    ["zh-MO", "zh-Hant"], ["zh-CN", "zh-Hans"], ["zh-SG", "zh-Hans"],
    ["zh-Hant-CN", "zh-Hant"], ["zh-Hans-TW", "zh-Hans"],
  ]) assert.equal(resolveLocale([browser]), expected, browser);
});

test("respects browser preference order and falls back safely", () => {
  assert.equal(resolveLocale(["xx-XX", "fr-CA", "de"]), "fr");
  assert.equal(resolveLocale(["not a locale", "ko-KR"]), "ko");
  assert.equal(resolveLocale(["", "zz", "constructor", "__proto__"]), "en");
  assert.equal(resolveLocale([]), "en");
});
