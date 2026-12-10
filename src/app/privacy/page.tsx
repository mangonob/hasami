import type { Metadata } from "next";
import { PrivacyPolicy } from "@/components/privacy-policy";
import { LanguageProvider } from "@/i18n/provider";
import "./privacy.css";

export const metadata: Metadata = { title: "Privacy Policy · Hasami" };

export default function PrivacyPage() {
  return <LanguageProvider><PrivacyPolicy /></LanguageProvider>;
}
