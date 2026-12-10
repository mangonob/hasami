import type { Locale as AppLocale } from "./locale";
import type { Messages as AppMessages } from "./messages";

declare module "use-intl" {
  interface AppConfig {
    Locale: AppLocale;
    Messages: AppMessages;
  }
}
