"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { products } from "@/lib/data";
import { ProductIcon } from "./icons";
import { requestPart } from "@/lib/prefill";

/** Flows straight out of the hero swoosh, so it shares the charcoal colour. */
export function Products() {
  const [open, setOpen] = useState<string | null>(products[0].id);

  return (
    <section id="products" className="bg-ink pb-24 pt-10 text-white sm:pb-32 sm:pt-14">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="display text-[clamp(2rem,4.4vw,3.5rem)]">
              Ten families of parts for Sinotruk and HOWO trucks
            </h2>
            <p className="measure mt-6 text-lg text-white/70">
              From engine assemblies to cabin panels, everything is genuine, sourced from China and
              held in our Addis Ababa warehouse. Open a family to see what it covers, then ask for
              the exact part you need.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => requestPart({})}
                className="h-12 rounded-full bg-zebu px-7 font-semibold transition-colors hover:bg-zebu-deep"
              >
                Ask about a part
              </button>
              <a
                href="#warehouse"
                className="inline-flex h-12 items-center rounded-full border border-white/25 px-7 font-semibold transition-colors hover:bg-white hover:text-ink"
              >
                See the warehouse
              </a>
            </div>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {products.map((p) => {
            const isOpen = open === p.id;
            return (
              <li key={p.id} className="border-b border-white/12 first:border-t">
                <h3>
                  <button
                    type="button"
                    id={`tab-${p.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${p.id}`}
                    onClick={() => setOpen(isOpen ? null : p.id)}
                    className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-6"
                  >
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
                        isOpen
                          ? "bg-zebu text-white"
                          : "bg-white/8 text-white group-hover:bg-white group-hover:text-ink"
                      }`}
                    >
                      <ProductIcon id={p.id} className="size-5" />
                    </span>
                    <span className="display-sm text-xl sm:text-2xl">{p.name}</span>
                    <Plus
                      className={`ml-auto size-6 shrink-0 text-white/60 transition-transform duration-300 ${
                        isOpen ? "rotate-45 text-zebu" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`panel-${p.id}`}
                  role="region"
                  aria-labelledby={`tab-${p.id}`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-7 pl-[3.75rem] sm:pl-[4.25rem]">
                      <p className="measure text-white/75">{p.blurb}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {p.includes.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-white/15 px-3.5 py-1 text-sm text-white/80"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => requestPart({ category: p.id })}
                        className="mt-5 text-[0.95rem] font-semibold text-white underline decoration-zebu decoration-2 underline-offset-[6px] transition-colors hover:text-zebu"
                      >
                        Request {p.name.toLowerCase()}
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
