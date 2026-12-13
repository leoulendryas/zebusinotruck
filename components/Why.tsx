import { customers, why } from "@/lib/data";
import { MiscIcon } from "./icons";

export function Why() {
  return (
    <section id="why" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(2rem,4.4vw,3.5rem)]">
              A parts supplier that keeps your trucks moving
            </h2>
            <p className="measure mt-6 text-lg text-steel">
              Downtime is the most expensive part of owning a heavy truck. We built Zebu around
              short lead times, genuine parts and plain, honest service, so a repair is a few hours
              of work and not a few weeks of waiting.
            </p>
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
                <span className="grid size-12 place-items-center rounded-xl bg-zebu/10 text-zebu">
                  <MiscIcon name={item.icon} className="size-6" />
                </span>
                <h3 className="display-sm mt-5 text-2xl">{item.title}</h3>
                <p className="mt-2 text-steel">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 rounded-3xl bg-paper p-8 sm:p-12">
          <h3 className="display-sm text-2xl sm:text-3xl">Who we supply</h3>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-5">
            {customers.map((c) => (
              <li key={c.label} className="flex flex-col items-start gap-3">
                <span className="grid size-12 place-items-center rounded-full bg-white text-ink shadow-lift">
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
