"use client";

import { HeroPartsCarousel } from "./HeroPartsCarousel";
import { PartFinder } from "./PartFinder";
import { useLanguage } from "./LanguageProvider";
import { getFacts, getSite, ui } from "@/lib/i18n";
import { MessageCircle, Phone } from "lucide-react";

export function Hero() {
  const { lang } = useLanguage();
  const site = getSite(lang);
  const facts = getFacts(lang);
  const t = ui[lang].hero;

  return (
    <section id="top" className="relative isolate overflow-hidden pt-[4.25rem]">
      {/* studio spotlight behind the parts showcase */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 -z-10 h-[120%] w-full bg-[radial-gradient(closest-side,#ffffff_0%,rgba(255,255,255,0.7)_45%,rgba(243,244,246,0)_100%)] lg:-right-[10%] lg:w-[85%] dark:bg-[radial-gradient(closest-side,rgba(239,35,45,0.14)_0%,rgba(255,255,255,0.03)_45%,rgba(13,17,23,0)_100%)]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-4 lg:min-h-[44rem] lg:grid-cols-12">
          <div className="relative z-10 min-w-0 pb-4 pt-8 sm:pt-10 lg:col-span-6 lg:py-20">
            <h1
              className="enter display text-[clamp(2.2rem,5vw,4.6rem)]"
              style={{ ["--delay" as string]: "80ms" }}
            >
              {t.title}
            </h1>

            <p
              className="enter measure mt-6 text-lg text-steel"
              style={{ ["--delay" as string]: "220ms" }}
            >
              {t.subtitle}
            </p>

            <div className="enter mt-9" style={{ ["--delay" as string]: "360ms" }}>
              <PartFinder />
            </div>

            <div
              className="enter mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem] font-semibold"
              style={{ ["--delay" as string]: "480ms" }}
            >
              <a href={site.phone.href} className="inline-flex items-center gap-2 text-ink hover:text-zebu dark:text-white">
                <Phone className="size-4 text-zebu" strokeWidth={2.25} aria-hidden="true" />
                {site.phone.label}
              </a>
              <a
                href={`https://wa.me/${site.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink hover:text-zebu dark:text-white"
              >
                <MessageCircle className="size-4 text-zebu" strokeWidth={2.25} aria-hidden="true" />
                {t.whatsappAction}
              </a>
            </div>
          </div>

          <div className="relative h-[24rem] min-w-0 sm:h-[30rem] lg:col-span-6 lg:h-[38rem]">
            <HeroPartsCarousel />
          </div>
        </div>

        <dl className="enter mt-2 grid grid-cols-2 border-t border-line md:grid-cols-4" style={{ ["--delay" as string]: "620ms" }}>
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`py-6 pr-4 md:px-6 md:first:pl-0 ${i > 0 ? "md:border-l md:border-line" : ""} ${
                i % 2 === 1 ? "pl-6 border-l border-line md:pl-6" : ""
              }`}
            >
              <dt className="text-sm text-steel">{f.label}</dt>
              <dd className="display-sm mt-1 text-xl sm:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* the brochure's red and charcoal swoosh, as a quiet closing edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="mt-2 block h-12 w-full sm:h-16 lg:h-20"
      >
        <path d="M0 90V52C220 8 520 0 820 34s420 40 620 6V90Z" fill="#1b2027" />
        <path d="M0 58C230 16 520 8 820 42s420 38 620 2v8C1240 84 1040 78 820 50S230 24 0 66Z" className="fill-zebu" />
      </svg>
    </section>
  );
}
