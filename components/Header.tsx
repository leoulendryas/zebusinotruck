"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/data";

export function Header() {
  const pathname = usePathname();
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
          ? "bg-white/92 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl"
          : "bg-white/80 shadow-[0_1px_0_rgba(217,221,227,0.5)] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8">
        <Link href="/" aria-label="Zebu Trading, home" className="shrink-0" onClick={() => setOpen(false)}>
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
                  active ? "text-ink" : "text-ink/75 hover:text-ink"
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

        <div className="flex items-center gap-3">
          <a
            href={site.phone.href}
            className="hidden items-center gap-2 text-sm font-semibold text-ink xl:flex"
          >
            <Phone className="size-4 text-zebu" strokeWidth={2} aria-hidden="true" />
            {site.phone.label}
          </a>
          <Link
            href="/contact"
            className="hidden h-11 items-center rounded-full bg-ink px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-zebu sm:inline-flex"
          >
            Request a quote
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-zebu lg:hidden"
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
          className="absolute inset-x-0 top-full h-[calc(100svh-4.25rem)] overflow-y-auto bg-ink px-5 pb-10 pt-6 text-white [animation:menu-in_300ms_ease-out_both] lg:hidden"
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
              Request a quote
            </Link>
            <a
              href={site.phone.href}
              className="grid h-14 place-items-center rounded-full border border-white/25 text-lg font-semibold"
            >
              Call {site.phone.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
