"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { resolveFileUrl } from "@/lib/api";
import { cn } from "@/lib/utils";

const SLIDE_MS = 4500;

/** Photos that fade into each other, each with its own caption. */
export function HeroPhotos({ images, title }) {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const count = images.length;

  useEffect(() => {
    if (count < 2 || reduce) return undefined;
    const timer = setInterval(() => setCurrent((i) => (i + 1) % count), SLIDE_MS);
    return () => clearInterval(timer);
  }, [count, reduce]);

  const active = count ? current % count : 0;

  return images.map((image, i) => (
    // The caption fades together with its photo, so the two never disagree
    <div
      key={image.image_url}
      className={cn("absolute inset-0 transition-opacity duration-1000", i === active ? "opacity-100" : "opacity-0")}
      aria-hidden={i !== active}
    >
      <Image
        src={resolveFileUrl(image.image_url)}
        alt={image.caption || title}
        fill
        priority={i === 0}
        sizes="(max-width: 1280px) 100vw, 1240px"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />
      {image.caption ? (
        <div className="absolute bottom-4 right-6 text-xs text-white/75 font-medium hidden sm:block">{image.caption}</div>
      ) : null}
    </div>
  ));
}

export default function CountryHero({ title, subtitle, images, deliveryText, onCheckDocuments }) {
  return (
    <section className="w-full max-w-[1240px] mx-auto sm:px-6 lg:px-8 sm:pt-4 pb-2" data-testid="country-hero">
      <div className="relative w-full min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] sm:rounded-3xl lg:rounded-[32px] overflow-hidden shadow-2xl bg-slate-900 flex items-center justify-center">
        <HeroPhotos images={images} title={title} />

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl px-5 py-16 space-y-4 sm:space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight drop-shadow-lg text-balance">
            {title}
          </h1>
          {subtitle ? <p className="text-sm sm:text-lg text-white/85 max-w-2xl">{subtitle}</p> : null}
          <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-lg text-xs sm:text-sm font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-300" aria-hidden="true" />
            <span suppressHydrationWarning>{deliveryText}</span>
          </div>
          {onCheckDocuments ? (
            <button
              type="button"
              onClick={onCheckDocuments}
              data-testid="hero-check-documents"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-visa hover:bg-visa-hover text-white font-bold text-sm sm:text-base shadow-xl shadow-indigo-500/25 active:scale-95 transition cursor-pointer"
            >
              Check required documents
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
