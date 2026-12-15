"use client";

import { useInView } from "@/hooks/useInView";
import { useLanguage } from "./LanguageProvider";
import { getTimeline, ui } from "@/lib/i18n";

export function Timeline() {
  const { lang } = useLanguage();
  const timeline = getTimeline(lang);
  const t = ui[lang].storyPage;
  const { ref, inView } = useInView<HTMLOListElement>(0.25);

  return (
    <section id="history" className="bg-white py-24 sm:py-32 dark:bg-[#11161d]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <h2 className="display text-[clamp(2rem,4.4vw,3.5rem)]">{t.timelineTitle}</h2>
          <p className="measure mt-6 text-lg text-steel">{t.timelineBody}</p>
        </div>

        <ol ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
          {/* line: vertical on phones, horizontal from md up */}
          <span aria-hidden="true" className="absolute bottom-3 left-[0.62rem] top-3 w-0.5 bg-line md:hidden" />
          <span
            aria-hidden="true"
            className={`absolute bottom-3 left-[0.62rem] top-3 w-0.5 origin-top bg-zebu transition-transform duration-[1800ms] ease-out md:hidden ${
              inView ? "scale-y-100" : "scale-y-0"
            }`}
          />
          <span aria-hidden="true" className="absolute left-0 right-0 top-[0.62rem] hidden h-0.5 bg-line md:block" />
          <span
            aria-hidden="true"
            className={`absolute left-0 right-0 top-[0.62rem] hidden h-0.5 origin-left bg-zebu transition-transform duration-[2200ms] ease-out md:block ${
              inView ? "scale-x-100" : "scale-x-0"
            }`}
          />

          {timeline.map((step, i) => (
            <li key={step.year} className="relative pl-10 md:pl-0 md:pt-12">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1.5 size-[1.4rem] rounded-full border-[5px] bg-white transition-colors duration-500 md:top-0 dark:bg-[#11161d] ${
                  inView ? "border-zebu" : "border-line"
                }`}
                style={{ transitionDelay: `${i * 450}ms` }}
              />
              <p className="display text-3xl text-zebu">{step.year}</p>
              <h3 className="display-sm mt-3 text-xl">{step.title}</h3>
              <p className="mt-2 text-steel">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
