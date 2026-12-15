"use client";

import { MiscIcon } from "./icons";
import { useLanguage } from "./LanguageProvider";
import { getCustomers, getWhy, ui } from "@/lib/i18n";

export function Why() {
  const { lang } = useLanguage();
  const why = getWhy(lang);
  const customers = getCustomers(lang);
  const t = ui[lang].whyPage;

  return (
    <section id="why" className="bg-white py-24 sm:py-32 dark:bg-[#11161d]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(2rem,4.4vw,3.5rem)]">{t.sectionTitle}</h2>
            <p className="measure mt-6 text-lg text-steel">{t.sectionBody}</p>
          </div>

          <ul className="grid sm:grid-cols-2 lg:col-span-7">
            {why.map((item, i) => (
              <li
                key={item.title}
                className={[
                  "border-line py-8",
                  i > 0 ? "border-t" : "",
                  i === 1 ? "sm:border-t-0" : "",
                  i % 2 === 0 ? "sm:pl-0 sm:pr-8" : "sm:border-l sm:pl-8",
                ].join(" ")}
              >
                <span className="grid size-12 place-items-center rounded-xl bg-zebu/10 text-zebu dark:bg-zebu/15">
                  <MiscIcon name={item.icon} className="size-6" />
                </span>
                <h3 className="display-sm mt-5 text-2xl">{item.title}</h3>
                <p className="mt-2 text-steel">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 rounded-3xl bg-paper p-8 sm:p-12 dark:bg-[#161b22] dark:ring-1 dark:ring-white/10">
          <h3 className="display-sm text-2xl sm:text-3xl">{t.whoWeSupply}</h3>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-5">
            {customers.map((c) => (
              <li key={c.label} className="flex flex-col items-start gap-3">
                <span className="grid size-12 place-items-center rounded-full bg-white text-ink shadow-lift dark:bg-[#1f2630] dark:text-white dark:ring-1 dark:ring-white/12">
                  <MiscIcon name={c.icon} className="size-5" />
                </span>
                <span className="font-semibold leading-snug">{c.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
