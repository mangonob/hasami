import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createTranslator } from "use-intl/core";
import { languages } from "../src/i18n/locale.ts";

for (const catalog of ["messages", "privacy"]) {
  test(`all 28 ${catalog} catalogs are complete and valid ICU messages`, () => {
    const readCatalog = (locale: string) =>
      JSON.parse(readFileSync(new URL(`../src/i18n/${catalog}/${locale}.json`, import.meta.url), "utf8"));
    const english = readCatalog("en");
    assert.equal(languages.length, 28);
    for (const [locale] of languages) {
      const messages = readCatalog(locale);
      assert.deepEqual(Object.keys(messages).sort(), Object.keys(english).sort(), locale);
      if (catalog === "messages") assert.equal(Object.keys(messages.tools).length, 11, locale);
      const errors: Error[] = [];
      const t = createTranslator({ locale, messages, onError: (error) => errors.push(error) });
      for (const [key, value] of Object.entries(messages)) {
        if (typeof english[key] === "string") {
          assert.ok(typeof value === "string" && value.trim(), `${locale}: ${key}`);
          assert.equal(t(key), value, `${locale}: ${key}`);
        }
      }
      assert.deepEqual(errors, [], locale);
    }
  });
}
