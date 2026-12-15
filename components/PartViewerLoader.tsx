"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import type { ProductId } from "@/lib/data";
import type { ProductSlug } from "@/lib/products";
import { ProductIcon } from "./icons";

function Fallback({ id }: { id?: ProductId }) {
  return (
    <div className="grid aspect-[4/3] w-full place-items-center sm:aspect-[5/4]" aria-hidden="true">
      {id && <ProductIcon id={id} className="size-28 text-ink/15 dark:text-white/15" strokeWidth={1} />}
    </div>
  );
}

class Boundary extends Component<{ id?: ProductId; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback id={this.props.id} /> : this.props.children;
  }
}

const Viewer = dynamic(() => import("./PartViewer"), {
  ssr: false,
  loading: () => <div className="aspect-[4/3] w-full sm:aspect-[5/4]" aria-hidden="true" />,
});

export function PartViewerLoader({ family, product }: { family?: ProductId; product?: ProductSlug }) {
  return (
    <Boundary id={family}>
      <Viewer family={family} product={product} />
    </Boundary>
  );
}
