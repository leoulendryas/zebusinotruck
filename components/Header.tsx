"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";
import { getNav, getSite, ui } from "@/lib/i18n";

export function Header() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const nav = getNav(lang);
  const site = getSite(lang);
  const t = ui[lang];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 12);
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open
          ? "bg-white/92 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl dark:bg-[#11151c]/92 dark:shadow-[0_1px_0_rgba(255,255,255,0.08)]"
          : "bg-white/80 shadow-[0_1px_0_rgba(217,221,227,0.5)] backdrop-blur-md dark:bg-[#0d1117]/80 dark:shadow-[0_1px_0_rgba(255,255,255,0.06)]"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8">
        <Link href="/" aria-label={t.header.brandAria} className="shrink-0" onClick={() => setOpen(false)}>
          <Logo className="h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 text-[0.95rem] font-medium transition-colors ${
                  active
                    ? "text-ink dark:text-white"
                    : "text-ink/75 hover:text-ink dark:text-white/75 dark:hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-zebu transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.phone.href}
            className="hidden items-center gap-2 text-sm font-semibold text-ink xl:flex dark:text-white/90 dark:hover:text-white"
          >
            <Phone className="size-4 text-zebu" strokeWidth={2} aria-hidden="true" />
            {site.phone.label}
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.header.switchToLight : t.header.switchToDark}
            className="grid size-10 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink hover:bg-paper sm:size-11 dark:border-white/15 dark:bg-[#161b22] dark:text-white dark:hover:border-white/40 dark:hover:bg-[#1f2630]"
          >
            {theme === "dark" ? (
              <Sun className="size-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="size-4 text-ink" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.header.switchLangAria}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-white px-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper sm:h-11 sm:px-4 dark:border-white/15 dark:bg-[#161b22] dark:text-white dark:hover:border-white/40 dark:hover:bg-[#1f2630]"
          >
            <Globe className="size-4 text-zebu" aria-hidden="true" />
            <span>{t.header.switchLabel}</span>
          </button>
          <Link
            href="/contact"
            className="hidden h-11 items-center rounded-full bg-ink px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-zebu sm:inline-flex dark:bg-zebu dark:hover:bg-zebu-deep"
          >
            {t.common.requestQuote}
          </Link>
          <button
            type="button"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-zebu sm:size-11 lg:hidden dark:bg-white dark:text-ink dark:hover:bg-zebu dark:hover:text-white"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* scroll progress */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5" aria-hidden="true">
        <div
          className="h-full origin-left bg-zebu"
          style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
        />
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100svh-4.25rem)] overflow-y-auto bg-ink px-5 pb-10 pt-6 text-white [animation:menu-in_300ms_ease-out_both] lg:hidden dark:border-t dark:border-white/10 dark:bg-[#0d1117]"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`display-sm border-b border-white/10 py-4 text-2xl sm:py-5 sm:text-3xl ${
                    active ? "text-zebu" : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-8 grid gap-3">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="grid h-14 place-items-center rounded-full bg-zebu text-lg font-semibold"
            >
              {t.common.requestQuote}
            </Link>
            <a
              href={site.phone.href}
              className="grid h-14 place-items-center rounded-full border border-white/25 text-lg font-semibold"
            >
              {t.header.callPrefix} {site.phone.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
