"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import { assetBase } from "@/lib/assets";
import { LanguageMenu } from "./language-menu";

function Brand({ home }: { home: boolean }) {
  return (
    <Link className="brand" href={home ? "#top" : "/"} aria-label="Hasami">
      <Image src={`${assetBase}a148af4bc8319874.svg`} width={29} height={29} alt="" />
      <span>Hasami</span>
    </Link>
  );
}

export function Download({ children, small = false }: { children: ReactNode; small?: boolean }) {
  // The download URL is intentionally empty until a release is available.
  return <button className={small ? "button button-small" : "button button-primary"} type="button" disabled>{children}</button>;
}

export function SiteHeader({ home = false }: { home?: boolean }) {
  const t = useTranslations();
  return (
    <header id="top" className="site-header">
      <div className="container header-inner">
        <Brand home={home} />
        <nav className="navigation">
          {(["features", "shortcuts", "install"] as const).map(id => (
            <Link key={id} className="section-link" href={`${home ? "" : "/"}#${id}`}>{t(id)}</Link>
          ))}
          <LanguageMenu />
          <Download small>{t("download")}</Download>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  const t = useTranslations();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Brand home={home} />
        <div className="footer-links">
          <p>{t("footer")}</p>
          {home && <Link href="/privacy/#top" prefetch={false}>{t("privacyTitle")}</Link>}
        </div>
      </div>
    </footer>
  );
}
