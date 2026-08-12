"use client";

import { useEffect, useState } from "react";
import { BlackHoleHeroSection } from "@/components/ui/blackhole-hero-section";

/** True while the viewport is narrow. Drives the layout swap below. */
function useNarrow(query = "(max-width: 767px)") {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const sync = () => setNarrow(m.matches);
    sync();
    m.addEventListener("change", sync);
    return () => m.removeEventListener("change", sync);
  }, [query]);
  return narrow;
}

/**
 * The site's hero, built around the black hole rather than laid on top of it.
 *
 * The hole is pushed off centre with `focus`, so the busy half and the reading
 * half never overlap, and `scrim` darkens only the edge the copy sits on. On a
 * phone the arrangement turns through 90°: copy at the top under a veil, the
 * hole low and whole in the bottom third.
 */
export default function Hero() {
  const narrow = useNarrow();

  return (
    <section className="relative min-h-[92svh] w-full md:min-h-[720px]">
      <BlackHoleHeroSection
        focus={narrow ? [0.5, 0.76] : [0.72, 0.46]}
        scrim={narrow ? "top" : "left"}
        scrimStrength={0.9}
        distance={24}
        elevation={narrow ? -7 : -5.5}
        fov={narrow ? 58 : 42}
        glow={narrow ? 0.85 : 1}
        steps={narrow ? 200 : 300}
        resolution={narrow ? 0.6 : 0.7}
        hotColor="#FFF3DE"
        midColor="#FF9838"
        coolColor="#8E3A0B"
        doppler={0.35}
      >
        <div className="flex h-full min-h-[92svh] items-start px-6 pt-14 sm:px-10 md:min-h-[720px] md:items-center md:pt-0 lg:px-20">
          <div className="max-w-[34rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              A process, not a template
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.04] text-white sm:text-6xl lg:text-[4.25rem]">
              Build apps and websites{" "}
              <span className="text-accent">with AI.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">
              Eight steps from a raw idea to a shipped product. Write it down,
              hand it to the AI, and let it do the heavy lifting while you make
              every call.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#process"
                className="bg-accent px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent-deep"
              >
                Start at step one
              </a>
              <a
                href="#checklist"
                className="border border-white/20 px-6 py-3 text-sm text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                Open the checklist
              </a>
            </div>
          </div>
        </div>
      </BlackHoleHeroSection>
    </section>
  );
}
