"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLocale, useTranslations } from "use-intl";
import Image from "next/image";
import { languages } from "@/i18n/locale";
import { useSetLocale } from "@/i18n/provider";
import { assetBase } from "@/lib/assets";

export function LanguageMenu() {
  const locale = useLocale();
  const t = useTranslations();
  const setLocale = useSetLocale();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const current = languages.find(([code]) => code === locale)!;

  useLayoutEffect(() => {
    if (open) menu.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function show() {
    setOpen(true);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const options = Array.from(menu.current?.querySelectorAll<HTMLButtonElement>("[role=menuitemradio]") ?? []);
    const index = options.indexOf(document.activeElement as HTMLButtonElement);
    let next: number | undefined;
    if (event.key === "ArrowDown") next = (index + 1) % options.length;
    if (event.key === "ArrowUp") next = (index - 1 + options.length) % options.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = options.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      options[next]?.focus();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
    if (event.key === "Tab") setOpen(false);
  }

  return (
    <div className="language-menu" ref={root} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button ref={trigger} className="language-trigger" type="button"
        aria-label={`${t("languageLabel")}: ${current[1]}`}
        aria-haspopup="menu" aria-expanded={open} aria-controls="language-options"
        onClick={() => open ? setOpen(false) : show()}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            show();
          }
        }}>
        <span>{current[1]}</span>
        {/* The exported globe is 17 × 17 inside the design's 20 × 20 slot. */}
        <span className="globe"><Image src={`${assetBase}0c57fbcb3fff18c3.svg`} width={17} height={17} alt="" /></span>
      </button>
      {open && (
        <div className="language-panel" id="language-options" ref={menu} onKeyDown={navigate}>
          <div className="current-language" aria-hidden="true"><span>✓</span><bdi>{current[1]}</bdi></div>
          <div className="language-list" role="menu" aria-label={t("languageLabel")}>
            {languages.map(([code, label]) => (
              <button key={code} role="menuitemradio" aria-checked={locale === code}
                tabIndex={-1} type="button" lang={code}
                onClick={() => { setLocale(code); close(); }}>
                <bdi>{label}</bdi><span dir="ltr">{code}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
