"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductId } from "@/lib/data";
import { catalogue, familyFallbackImage, type ProductSlug } from "@/lib/products";

export function PartViewerLoader({
  family,
  product,
}: {
  family?: ProductId;
  product?: ProductSlug;
}) {
  const item = product ? catalogue.find((p) => p.slug === product) : undefined;
  const images =
    item?.gallery && item.gallery.length > 0
      ? item.gallery
      : [item?.image ?? (family ? familyFallbackImage[family] : "/images/company-intro.png")];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentSrc = images[selectedIndex] ?? images[0];
  const alt = item?.name ?? (family ? `${family} spare parts` : "Zebu Trading spare parts");

  return (
    <div className="w-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-white sm:aspect-[5/4] dark:bg-[#161b22]">
        <Image
          src={currentSrc}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-contain p-2 sm:p-4"
        />
      </div>
      {images.length > 1 && (
        <div className="flex items-center justify-center gap-2 border-t border-line bg-paper/70 p-2.5 dark:border-white/10 dark:bg-[#11161d]">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View angle ${idx + 1} of ${alt}`}
              className={`relative size-14 overflow-hidden rounded-xl bg-white ring-2 transition-all sm:size-16 dark:bg-[#161b22] ${
                idx === selectedIndex
                  ? "ring-zebu"
                  : "ring-line opacity-70 hover:opacity-100 dark:ring-white/15"
              }`}
            >
              <Image src={src} alt={`${alt} angle ${idx + 1}`} fill sizes="64px" className="object-contain p-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
