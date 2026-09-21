"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full animate-pulse rounded-3xl bg-gradient-to-br from-[var(--color-paper-soft)] to-white" />
  ),
});

export function Hero3D() {
  return (
    <div className="absolute inset-0 -z-0">
      <HeroScene />
    </div>
  );
}
