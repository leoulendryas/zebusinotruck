"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function PartFinder() {
  const [value, setValue] = useState("");
  const router = useRouter();

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim();
        router.push(q ? `/parts?q=${encodeURIComponent(q)}` : "/parts");
      }}
      className="flex w-full max-w-xl items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-lift ring-1 ring-line focus-within:ring-2 focus-within:ring-zebu"
    >
      <Search className="size-5 shrink-0 text-steel" aria-hidden="true" />
      <label htmlFor="part-finder" className="sr-only">
        Part name or number
      </label>
      <input
        id="part-finder"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Part name or number, e.g. oil filter"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent py-3 text-base outline-none placeholder:text-steel/80 focus-visible:outline-none"
      />
      <button
        type="submit"
        className="h-12 shrink-0 rounded-full bg-zebu px-5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-zebu-deep sm:px-7"
      >
        Find parts
      </button>
    </form>
  );
}
