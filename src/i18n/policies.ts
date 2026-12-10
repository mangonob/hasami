import type { Locale } from "./locale";
import ar from "./privacy/ar.json";
import cs from "./privacy/cs.json";
import da from "./privacy/da.json";
import de from "./privacy/de.json";
import el from "./privacy/el.json";
import en from "./privacy/en.json";
import es419 from "./privacy/es-419.json";
import esES from "./privacy/es-ES.json";
import fi from "./privacy/fi.json";
import fr from "./privacy/fr.json";
import hu from "./privacy/hu.json";
import id from "./privacy/id.json";
import it from "./privacy/it.json";
import ja from "./privacy/ja.json";
import ko from "./privacy/ko.json";
import nl from "./privacy/nl.json";
import pl from "./privacy/pl.json";
import ptBR from "./privacy/pt-BR.json";
import ptPT from "./privacy/pt-PT.json";
import ro from "./privacy/ro.json";
import ru from "./privacy/ru.json";
import sv from "./privacy/sv.json";
import th from "./privacy/th.json";
import tr from "./privacy/tr.json";
import uk from "./privacy/uk.json";
import vi from "./privacy/vi.json";
import zhHans from "./privacy/zh-Hans.json";
import zhHant from "./privacy/zh-Hant.json";

export const policies = {
  ar,
  cs,
  da,
  de,
  el,
  en,
  "es-419": es419,
  "es-ES": esES,
  fi,
  fr,
  hu,
  id,
  it,
  ja,
  ko,
  nl,
  pl,
  "pt-BR": ptBR,
  "pt-PT": ptPT,
  ro,
  ru,
  sv,
  th,
  tr,
  uk,
  vi,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
} satisfies Record<Locale, typeof en>;
