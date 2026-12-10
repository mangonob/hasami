"use client";

import { useEffect } from "react";
import { useFormatter, useLocale, useTranslations } from "use-intl";
import { createTranslator } from "use-intl/core";
import { policies } from "@/i18n/policies";
import { SiteFooter, SiteHeader } from "./site-navigation";

const sections = [
  ["screen", ["screenCapture", "screenPermission"]],
  ["images", ["processing"]],
  ["clipboard", ["paste", "sharing"]],
  ["settings", ["preferences", "diagnostics"]],
  ["thirdParties", ["tracking"]],
  ["retention", ["deletion", "withdrawal"]],
  ["website", ["storage", "hosting", "githubPrivacy"]],
  ["contact", ["requests", "contactEmail", "emailHandling", "providers"]],
  ["updates", ["changes"]],
] as const;

const effectiveDate = new Date("2026-12-10T00:00:00Z");
const contactEmail = "mangonob1996@gmail.com";

export function PrivacyPolicy() {
  const locale = useLocale();
  const format = useFormatter();
  const labels = useTranslations();
  const title = labels("privacyTitle");
  const t = createTranslator({ locale, messages: policies[locale] });

  useEffect(() => {
    document.title = `${title} · Hasami`;
  }, [title]);

  return (
    <>
      <SiteHeader />
      <main className="container privacy-policy">
        <header className="policy-intro">
          <h1>{title}</h1>
          <p>{t("scope")}</p>
          <p className="policy-date">
            <span>{t("effectiveDate")}</span>
            <time dateTime="2026-12-10">{format.dateTime(effectiveDate, { year: "numeric", month: "numeric", day: "numeric" })}</time>
          </p>
        </header>
        {sections.map(([heading, paragraphs]) => (
          <section className="policy-section" key={heading} aria-labelledby={heading}>
            <h2 id={heading}>{t(heading)}</h2>
            <div className="policy-copy">
              {paragraphs.map(key => {
                if (key === "contactEmail") {
                  return <a key={key} href={`mailto:${contactEmail}`}><bdi>{contactEmail}</bdi></a>;
                }
                if (key === "githubPrivacy") {
                  return <a key={key} href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">{t(key)}</a>;
                }
                return <p key={key}>{t(key)}</p>;
              })}
            </div>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
