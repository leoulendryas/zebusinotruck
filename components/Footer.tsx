"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { useLanguage } from "./LanguageProvider";
import { getNav, getSite, ui } from "@/lib/i18n";

export function Footer() {
  const { lang } = useLanguage();
  const nav = getNav(lang);
  const site = getSite(lang);
  const t = ui[lang];
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative bg-ink text-white">
      <svg aria-hidden="true" viewBox="0 0 1440 40" preserveAspectRatio="none" className="block h-6 w-full sm:h-10">
        <path d="M0 40V0h1440v8C1100 36 740 40 0 8Z" className="fill-zebu" />
      </svg>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-10 pt-14 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href="/" className="inline-block" aria-label={t.header.brandAria}>
            <Logo tone="light" className="h-12" />
          </Link>
          <p className="mt-6 max-w-sm text-white/70">{site.mission}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="display-sm text-lg">{t.footer.explore}</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/70 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="display-sm text-lg">{t.footer.reachUs}</p>
          <ul className="mt-4 space-y-2.5 text-white/70">
            <li><a href={site.phone.href} className="hover:text-white">{site.phone.label}</a></li>
            <li><a href={site.mobile.href} className="hover:text-white">{site.mobile.label}</a></li>
            <li>
              <a href={`https://wa.me/${site.whatsapp.number}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {t.footer.whatsappTelegram} {site.whatsapp.label}
              </a>
            </li>
            <li>
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {site.address[0]}, {site.address[1]}
              </a>
            </li>
            <li>
              <a href={site.secondBranch.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {site.secondBranch.label} — {site.secondBranch.address}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/10 px-5 py-6 text-sm text-white/55 sm:flex-row sm:justify-between sm:px-8">
        <p>&copy; <span suppressHydrationWarning>{year}</span> {site.name}. {t.common.allRightsReserved}</p>
        <p>{t.footer.tagline}</p>
      </div>
    </footer>
  );
}
