import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createTranslator } from "use-intl/core";
import { languages } from "../src/i18n/locale.ts";

test("all 28 catalogs are complete and valid ICU messages", () => {
  const english = JSON.parse(readFileSync(new URL("../src/i18n/messages/en.json", import.meta.url), "utf8"));
  assert.equal(languages.length, 28);
  for (const [locale] of languages) {
    const messages = JSON.parse(readFileSync(new URL(`../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));
    assert.deepEqual(Object.keys(messages).sort(), Object.keys(english).sort(), locale);
    assert.equal(Object.keys(messages.tools).length, 11, locale);
    const errors: Error[] = [];
    const t = createTranslator({ locale, messages, onError: (error) => errors.push(error) });
    for (const [key, value] of Object.entries(messages)) {
      if (typeof value === "string") assert.equal(t(key), value, `${locale}: ${key}`);
    }
    assert.deepEqual(errors, [], locale);
  }
});
