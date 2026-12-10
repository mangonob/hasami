"use client";

import Image from "next/image";
import { useTranslations } from "use-intl";
import { HeroParticles } from "./hero-particles";
import { LanguageMenu } from "./language-menu";
import { assetBase as assets } from "@/lib/assets";

function Brand() {
  return <a className="brand" href="#top" aria-label="Hasami"><Image src={`${assets}a148af4bc8319874.svg`} width={29} height={29} alt="" /><span>Hasami</span></a>;
}

function Download({ children, small = false }: { children: React.ReactNode; small?: boolean }) {
  // The download URL is intentionally empty until a release is available.
  return <button className={small ? "button button-small" : "button button-primary"} type="button" disabled>{children}</button>;
}

export function Home() {
  const t = useTranslations();
  const cards = ["counter", "measure", "drag", "precision"] as const;
  const extras = [
    ["crop", "368e3a0ed74cda03.svg"],
    ["spotlight", "dd798bdab8087c0c.svg"],
    ["export", "845b967852a6a8d9.svg"],
  ] as const;
  const tools = ["counter", "arrow", "text", "rectangle", "ellipse", "line", "pencil", "magnifier", "highlighter", "spotlight", "blur"] as const;
  const shortcuts = [
    ["tools.counter", "C"], ["selectObject", "V"], ["cropImage", "X"], ["drawArrow", "A"],
    ["addText", "T"], ["blurArea", "B"], ["tools.spotlight", "S"], ["saveImage", "⌘ S"],
  ] as const;

  return (
    <>
      <header id="top" className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="navigation">
            <a className="section-link" href="#features">{t("features")}</a>
            <a className="section-link" href="#shortcuts">{t("shortcuts")}</a>
            <a className="section-link" href="#install">{t("install")}</a>
            <LanguageMenu />
            <Download small>{t("download")}</Download>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <HeroParticles />
          <div className="container hero-inner">
            <h1 id="hero-title"><span>{t("heroLine1")}</span><span>{t("heroLine2")}</span></h1>
            <p className="hero-description">{t("heroDescription")}</p>
            <div className="hero-actions"><Download>{t("downloadMac")}</Download><a href="#features" className="button button-secondary">{t("viewFeatures")}</a></div>
            <p className="requirements">{t("requirements")}</p>
            <div className="editor-preview">
              <Image src={`${assets}editor.png`} width={806} height={575} alt={t("counterTitle")} priority />
            </div>
          </div>
        </section>

        <section id="features" className="features container" aria-labelledby="features-title">
          <div className="section-heading"><h2 id="features-title">{t("featuresTitle")}</h2><p>{t("featuresDescription")}</p></div>
          <ul className="tools">{tools.map(tool => <li key={tool}>{t(`tools.${tool}`)}</li>)}</ul>
          <div className="feature-grid">
            {cards.map(card => (
              <article className="feature-card" key={card}>
                <Image className="feature-image" src={`${assets}${card}.png`} width={508} height={270} alt="" />
                <div className="feature-copy"><h3>{t(`${card}Title`)}</h3><p>{t(`${card}Description`)}</p></div>
              </article>
            ))}
          </div>
          <div className="extra-grid">{extras.map(([key, icon]) => (
            <article className="extra-card" key={key}>
              <Image src={`${assets}${icon}`} width={26} height={26} alt="" />
              <div><h3>{t(`${key}Title`)}</h3><p>{t(`${key}Description`)}</p></div>
            </article>
          ))}</div>
        </section>

        <section id="shortcuts" className="shortcuts container" aria-labelledby="shortcuts-title">
          <div className="section-heading"><h2 id="shortcuts-title">{t("shortcutsTitle")}</h2><p>{t("shortcutsDescription")}</p></div>
          <dl className="shortcut-grid">{shortcuts.map(([label, key]) => (
            <div className="shortcut" key={key}><dt>{t(label)}</dt><dd><kbd dir="ltr">{key}</kbd></dd></div>
          ))}</dl>
        </section>

        <section id="install" className="install container" aria-labelledby="install-title">
          <h2 id="install-title">{t("installTitle")}</h2>
          <div className="install-panel">
            <ol className="install-steps">{([1, 2, 3] as const).map(step => (
              <li key={step}><span className="step-number" aria-hidden="true">0{step}</span><h3>{t(`step${step}Title`)}</h3><p>{t(`step${step}Description`)}</p></li>
            ))}</ol>
            <Download>{t("downloadFull")}</Download>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><Brand /><p>{t("footer")}</p></div></footer>
    </>
  );
}
