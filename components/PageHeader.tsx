import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  tone = "dark",
  children,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  crumbs?: Crumb[];
  tone?: "dark" | "light";
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";

  return (
    <section
      className={`relative isolate overflow-hidden pt-[4.25rem] ${
        dark
          ? "bg-ink text-white dark:border-b dark:border-white/10 dark:bg-[#141922]"
          : "bg-paper text-ink dark:border-b dark:border-line dark:bg-[#11161d] dark:text-white"
      }`}
    >
      {/* subtle studio glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full blur-3xl ${
          dark ? "bg-zebu/20" : "bg-white dark:bg-white/[0.04]"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -left-24 bottom-0 -z-10 h-[20rem] w-[20rem] rounded-full blur-3xl ${
          dark ? "bg-white/5" : "bg-zebu/5 dark:bg-zebu/12"
        }`}
      />

      <div className="mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol
              className={`flex flex-wrap items-center gap-1.5 text-sm ${
                dark ? "text-white/60" : "text-steel"
              }`}
            >
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />}
                  {c.href ? (
                    <Link
                      href={c.href}
                      className={`transition-colors ${
                        dark ? "hover:text-white" : "hover:text-ink dark:hover:text-white"
                      }`}
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className={dark ? "font-medium text-white" : "font-medium text-ink dark:text-white"}>
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zebu">
            <span className="h-px w-6 bg-zebu" aria-hidden="true" />
            {eyebrow}
          </p>
        )}

        <h1 className="enter display max-w-4xl text-[clamp(2.3rem,5vw,4.25rem)]">{title}</h1>
        <p
          className={`enter measure mt-5 text-lg sm:text-xl ${
            dark ? "text-white/75" : "text-steel"
          }`}
          style={{ ["--delay" as string]: "120ms" }}
        >
          {description}
        </p>

        {children && (
          <div className="enter mt-9" style={{ ["--delay" as string]: "220ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
