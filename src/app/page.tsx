import { Home } from "@/components/home";
import { LanguageProvider } from "@/i18n/provider";

export default function Page() {
  return <LanguageProvider><Home /></LanguageProvider>;
}
