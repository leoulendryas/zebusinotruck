"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";

function SceneFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="w-2/3 max-w-sm opacity-30">
        <circle
          cx="100"
          cy="100"
          r="78"
          fill="none"
          stroke="#e01b24"
          strokeWidth="22"
          strokeDasharray="16 12.3"
        />
        <circle cx="100" cy="100" r="62" fill="none" stroke="#1b2027" strokeWidth="8" />
      </svg>
    </div>
  );
}

/** If WebGL is unavailable we quietly show the static fallback. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <SceneFallback /> : this.props.children;
  }
}

const HeroPartsCarousel = dynamic(() => import("./HeroPartsCarousel"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export function HeroScene() {
  return (
    <SceneBoundary>
      <HeroPartsCarousel />
    </SceneBoundary>
  );
}
