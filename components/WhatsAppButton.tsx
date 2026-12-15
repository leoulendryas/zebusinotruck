"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { site } from "@/lib/data";
import { useLanguage } from "./LanguageProvider";
import { ui } from "@/lib/i18n";

/** Appears after the first screen so it never competes with the hero. */
export function WhatsAppButton() {
  const { lang } = useLanguage();
  const t = ui[lang].whatsappBtn;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/${site.whatsapp.number}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.aria}
      tabIndex={show ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-0 rounded-full bg-zebu px-4 text-white shadow-lift transition-all duration-300 hover:bg-zebu-deep sm:bottom-7 sm:right-7 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MessageCircle className="size-6" strokeWidth={2.25} aria-hidden="true" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[0.95rem] font-semibold transition-[max-width,margin] duration-300 group-hover:ml-2.5 group-hover:max-w-40 group-focus-visible:ml-2.5 group-focus-visible:max-w-40">
        {t.label}
      </span>
    </a>
  );
}
