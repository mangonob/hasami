import type { Locale } from "./locale";
import messages0 from "./messages/ar.json";
import messages1 from "./messages/cs.json";
import messages2 from "./messages/da.json";
import messages3 from "./messages/de.json";
import messages4 from "./messages/el.json";
import messages5 from "./messages/en.json";
import messages6 from "./messages/es-419.json";
import messages7 from "./messages/es-ES.json";
import messages8 from "./messages/fi.json";
import messages9 from "./messages/fr.json";
import messages10 from "./messages/hu.json";
import messages11 from "./messages/id.json";
import messages12 from "./messages/it.json";
import messages13 from "./messages/ja.json";
import messages14 from "./messages/ko.json";
import messages15 from "./messages/nl.json";
import messages16 from "./messages/pl.json";
import messages17 from "./messages/pt-BR.json";
import messages18 from "./messages/pt-PT.json";
import messages19 from "./messages/ro.json";
import messages20 from "./messages/ru.json";
import messages21 from "./messages/sv.json";
import messages22 from "./messages/th.json";
import messages23 from "./messages/tr.json";
import messages24 from "./messages/uk.json";
import messages25 from "./messages/vi.json";
import messages26 from "./messages/zh-Hans.json";
import messages27 from "./messages/zh-Hant.json";

export const messages = {
  "ar": messages0,
  "cs": messages1,
  "da": messages2,
  "de": messages3,
  "el": messages4,
  "en": messages5,
  "es-419": messages6,
  "es-ES": messages7,
  "fi": messages8,
  "fr": messages9,
  "hu": messages10,
  "id": messages11,
  "it": messages12,
  "ja": messages13,
  "ko": messages14,
  "nl": messages15,
  "pl": messages16,
  "pt-BR": messages17,
  "pt-PT": messages18,
  "ro": messages19,
  "ru": messages20,
  "sv": messages21,
  "th": messages22,
  "tr": messages23,
  "uk": messages24,
  "vi": messages25,
  "zh-Hans": messages26,
  "zh-Hant": messages27,
} satisfies Record<Locale, typeof messages5>;

export type Messages = (typeof messages)["en"];
