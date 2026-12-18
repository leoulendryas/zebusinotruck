"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Copy, MapPin, MessageCircle, Phone, Send, Globe } from "lucide-react";
import { PREFILL_EVENT, type Prefill } from "@/lib/prefill";
import { useLanguage } from "./LanguageProvider";
import { getProducts, getSite, ui } from "@/lib/i18n";

const initial = {
  name: "",
  phone: "",
  company: "",
  truck: "HOWO",
  category: "",
  part: "",
  quantity: "",
  notes: "",
};
type Form = typeof initial;
type Errors = Partial<Record<keyof Form, string>>;

function validate(f: Form, err: { errName: string; errPhone: string; errPart: string }): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = err.errName;
  if (!/^\+?[\d\s-]{7,}$/.test(f.phone.trim())) e.phone = err.errPhone;
  if (f.part.trim().length < 2) e.part = err.errPart;
  return e;
}

function buildMessage(
  f: Form,
  productsList: ReturnType<typeof getProducts>,
  t: (typeof ui)["en"]["quote"] | (typeof ui)["am"]["quote"],
) {
  const category = productsList.find((p) => p.id === f.category)?.name;
  const lines: string[] = [t.msgGreeting, ""];
  const add = (label: string, value?: string) => {
    if (value && value.trim()) lines.push(`${label}: ${value.trim()}`);
  };
  add(t.msgName, f.name);
  add(t.msgPhone, f.phone);
  add(t.msgCompany, f.company);
  add(t.msgTruck, f.truck);
  add(t.msgFamily, category);
  add(t.msgPart, f.part);
  add(t.msgQuantity, f.quantity);
  add(t.msgNotes, f.notes);
  return lines.join("\n");
}

const field =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-steel/70 focus:border-zebu focus:ring-4 focus:ring-zebu/15 aria-[invalid=true]:border-zebu-deep dark:border-white/12 dark:bg-[#0d1117] dark:text-white dark:aria-[invalid=true]:border-red-400";

function Field({
  id,
  label,
  error,
  optional,
  optionalLabel = "optional",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  optionalLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.95rem] font-semibold">
        {label}
        {optional && <span className="ml-1.5 font-normal text-steel">{optionalLabel}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-zebu-deep dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function Quote() {
  const { lang } = useLanguage();
  const products = getProducts(lang);
  const site = getSite(lang);
  const t = ui[lang].quote;

  const searchParams = useSearchParams();
  const initialPart = searchParams.get("part") ?? "";
  const rawCategory = searchParams.get("category") ?? "";
  const initialCategory = products.some((p) => p.id === rawCategory) ? rawCategory : "";

  const [form, setForm] = useState<Form>({
    ...initial,
    part: initialPart,
    category: initialCategory,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<string>("");

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<Prefill>).detail ?? {};
      setForm((f) => ({
        ...f,
        part: detail.part ? detail.part : f.part,
        category: detail.category ?? f.category,
      }));
      setStatus("");
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const set =
    (key: keyof Form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  const check = () => {
    const found = validate(form, t);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus(t.errStatus);
      const first = Object.keys(found)[0];
      document.getElementById(`q-${first}`)?.focus();
      return false;
    }
    return true;
  };

  const sendWhatsApp = () => {
    if (!check()) return;
    const url = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(buildMessage(form, products, t))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus(t.statusWhatsApp);
  };

  const sendTelegram = async () => {
    if (!check()) return;
    try {
      await navigator.clipboard.writeText(buildMessage(form, products, t));
      setStatus(t.statusTelegramCopied);
    } catch {
      setStatus(t.statusTelegramFallback);
    }
    window.open(`https://t.me/${site.telegram.handle}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="quote" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <h2 className="display text-[clamp(2rem,4.4vw,3.5rem)]">{t.heading}</h2>
          <p className="measure mt-6 text-lg text-steel">{t.intro}</p>

          <ul className="mt-10 space-y-6">
            <li className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-zebu" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="font-semibold">{t.phone}</p>
                <a href={site.phone.href} className="text-steel hover:text-zebu">{site.phone.label}</a>
                <span className="text-steel">{t.or}</span>
                <a href={site.mobile.href} className="text-steel hover:text-zebu">{site.mobile.label}</a>
              </div>
            </li>
            <li className="flex gap-4">
              <MessageCircle className="mt-1 size-5 shrink-0 text-zebu" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="font-semibold">{t.whatsappTelegram}</p>
                <a
                  href={`https://wa.me/${site.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-steel hover:text-zebu"
                >
                  {site.whatsapp.label}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-zebu" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="font-semibold">{t.visitUs}</p>
                <address className="not-italic text-steel">
                  {site.address[0]}
                  <br />
                  {site.address[1]}
                </address>
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                  <a
                    href={site.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-semibold text-ink underline decoration-zebu decoration-2 underline-offset-4 hover:text-zebu dark:text-white dark:hover:text-zebu"
                  >
                    {t.openMaps}
                  </a>
                  <a
                    href={site.secondBranch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-semibold text-ink underline decoration-zebu decoration-2 underline-offset-4 hover:text-zebu dark:text-white dark:hover:text-zebu"
                  >
                    {site.secondBranch.label}
                  </a>
                </div>
              </div>
            </li>
            <li className="flex gap-4">
              <Globe className="mt-1 size-5 shrink-0 text-zebu" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="font-semibold">{t.website}</p>
                <p className="text-steel">{site.domain}</p>
              </div>
            </li>
          </ul>
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            sendWhatsApp();
          }}
          className="min-w-0 rounded-3xl bg-white p-6 shadow-lift sm:p-10 lg:col-span-7 dark:bg-[#161b22] dark:ring-1 dark:ring-white/10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="q-name" label={t.yourName} error={errors.name}>
              <input
                id="q-name"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={set("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "q-name-error" : undefined}
                className={field}
              />
            </Field>
            <Field id="q-phone" label={t.phoneNumber} error={errors.phone}>
              <input
                id="q-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={set("phone")}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "q-phone-error" : undefined}
                className={field}
              />
            </Field>
            <Field id="q-company" label={t.company} optional optionalLabel={t.optional}>
              <input
                id="q-company"
                name="company"
                autoComplete="organization"
                value={form.company}
                onChange={set("company")}
                className={field}
              />
            </Field>
            <Field id="q-truck" label={t.truckBrand}>
              <select id="q-truck" name="truck" value={form.truck} onChange={set("truck")} className={field}>
                <option value="HOWO">HOWO</option>
                <option value="Sinotruk">Sinotruk</option>
                <option value="Other or not sure">{t.truckOther}</option>
              </select>
            </Field>
            <Field id="q-category" label={t.partFamily} optional optionalLabel={t.optional}>
              <select id="q-category" name="category" value={form.category} onChange={set("category")} className={field}>
                <option value="">{t.notSureYet}</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="q-quantity" label={t.quantity} optional optionalLabel={t.optional}>
              <input
                id="q-quantity"
                name="quantity"
                inputMode="numeric"
                value={form.quantity}
                onChange={set("quantity")}
                className={field}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field id="q-part" label={t.partNameOrNumber} error={errors.part}>
                <input
                  id="q-part"
                  name="part"
                  value={form.part}
                  onChange={set("part")}
                  placeholder={t.partPlaceholder}
                  aria-invalid={Boolean(errors.part)}
                  aria-describedby={errors.part ? "q-part-error" : undefined}
                  className={field}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field id="q-notes" label={t.notesLabel} optional optionalLabel={t.optional}>
                <textarea
                  id="q-notes"
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={set("notes")}
                  placeholder={t.notesPlaceholder}
                  className={`${field} resize-y`}
                />
              </Field>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="inline-flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-zebu px-7 text-base font-semibold text-white transition-colors hover:bg-zebu-deep"
            >
              <MessageCircle className="size-5" strokeWidth={2.25} aria-hidden="true" />
              {t.sendWhatsApp}
            </button>
            <button
              type="button"
              onClick={sendTelegram}
              className="inline-flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full border border-ink/20 px-7 text-base font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white dark:border-white/20 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-ink"
            >
              <Send className="size-5" strokeWidth={2.25} aria-hidden="true" />
              {t.sendTelegram}
            </button>
          </div>

          <p role="status" aria-live="polite" className="mt-4 flex min-h-6 items-start gap-2 text-sm text-steel">
            {status && status === t.statusTelegramCopied && (
              <Copy className="mt-0.5 size-4 shrink-0 text-zebu" aria-hidden="true" />
            )}
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
