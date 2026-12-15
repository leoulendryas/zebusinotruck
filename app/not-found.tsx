"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";
import { ui } from "@/lib/i18n";

export default function NotFound() {
  const { lang } = useLanguage();
  const t = ui[lang].notFound;

  return (
    <main className="grid min-h-svh place-items-center bg-paper px-6">
      <div className="max-w-md text-center">
        <Logo className="mx-auto mb-10 h-14" />
        <h1 className="display text-5xl">{t.title}</h1>
        <p className="mt-4 text-steel">{t.body}</p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-7 font-semibold text-white transition-colors hover:bg-zebu dark:bg-zebu dark:hover:bg-zebu-deep"
        >
          {t.backHome}
        </Link>
      </div>
    </main>
  );
}
