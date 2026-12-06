"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { products } from "@/data/products";
import type { Product } from "@/types";
import { useCartStore } from "@/store/cartStore";
import { useToastStore } from "@/store/toastStore";

/* Shoppable video strip — Brustro-style: no heading, pale-blue band,
   vertical 9:16 cards, product chip at the bottom, click opens a player.
   Videos are the store's own files: drop an .mp4 named after the product
   slug into public/videos/ (e.g. public/videos/cozy-autumn-stickers-sheet.mp4).
   Until a video file exists, the product photo shows in its place. */

const videoSrc = (p: Product) => `/videos/${p.slug}.mp4`;

export default function VideoStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<number | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const scrollByCard = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 216, behavior: "smooth" });
  };

  const markFailed = (slug: string) =>
    setFailed((prev) => {
      const next = new Set(prev);
      next.add(slug);
      return next;
    });

  const activeProduct = active !== null ? products[active] : null;
  const activeUnavailable = activeProduct ? !activeProduct.inStock || activeProduct.isComingSoon : true;

  return (
    <section className="bg-[#BCD9E4] py-10 sm:py-12">
      <div className="container relative">
        {/* Left chevron */}
        <button
          type="button"
          aria-label="Previous videos"
          onClick={() => scrollByCard(-1)}
          className="hidden sm:flex absolute -left-1 lg:-left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-lg bg-white shadow-md items-center justify-center text-gray-800 hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Cards track */}
        <div
          ref={trackRef}
          className="flex gap-3 sm:gap-4 overflow-x-auto snap-x pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              className="relative shrink-0 w-[172px] sm:w-[200px] aspect-[9/16] rounded-2xl overflow-hidden snap-start text-left bg-[#9DBECC] transition-all duration-500 hover:scale-[1.035] hover:shadow-[0_20px_42px_rgba(31,34,102,0.30)] hover:z-10"
              aria-label={`Watch ${p.title}`}
            >
              <Image
                src={p.images[0]}
                alt={p.title}
                fill
                className="object-cover"
                sizes="200px"
                loading="lazy"
              />
              {!failed.has(p.slug) && (
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  src={videoSrc(p)}
                  poster={p.images[0]}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onError={() => markFailed(p.slug)}
                />
              )}
              {/* Product chip */}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent p-2.5 pt-9 flex items-center gap-2">
                <span className="relative w-[34px] h-[34px] rounded-md overflow-hidden shrink-0 bg-white">
                  <Image src={p.images[0]} alt="" fill className="object-cover" sizes="34px" />
                </span>
                <span className="text-white text-xs font-medium leading-tight line-clamp-1">{p.title}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Right chevron */}
        <button
          type="button"
          aria-label="Next videos"
          onClick={() => scrollByCard(1)}
          className="hidden sm:flex absolute -right-1 lg:-right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-lg bg-white shadow-md items-center justify-center text-gray-800 hover:bg-gray-50 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Player overlay */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-[90] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            aria-label="Close player"
            onClick={() => setActive(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 border border-white/40 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X size={18} />
          </button>

          <button
            type="button"
            aria-label="Previous video"
            onClick={(e) => {
              e.stopPropagation();
              setActive((a) => (a !== null ? (a - 1 + products.length) % products.length : a));
            }}
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/40 text-white items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            className="relative h-[82vh] max-h-[720px] aspect-[9/16] max-w-[92vw] rounded-2xl overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={activeProduct.images[0]} alt={activeProduct.title} fill className="object-cover" sizes="420px" />
            {!failed.has(activeProduct.slug) && (
              <video
                key={activeProduct.slug}
                className="absolute inset-0 w-full h-full object-cover"
                src={videoSrc(activeProduct)}
                poster={activeProduct.images[0]}
                autoPlay
                loop
                playsInline
                controls
                onError={() => markFailed(activeProduct.slug)}
              />
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12 flex items-center gap-3">
              <span className="relative w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-white">
                <Image src={activeProduct.images[0]} alt="" fill className="object-cover" sizes="44px" />
              </span>
              <span className="text-white text-sm font-medium leading-snug line-clamp-2 flex-1">{activeProduct.title}</span>
              <button
                type="button"
                disabled={activeUnavailable}
                onClick={() => {
                  addItem(activeProduct);
                  addToast(`"${activeProduct.title}" added to cart!`, "success");
                }}
                className="shrink-0 bg-white text-[#1F2266] text-[13px] font-bold px-4 py-2.5 rounded-full hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {activeProduct.isComingSoon ? "Coming Soon" : !activeProduct.inStock ? "Out of Stock" : "Add To Cart"}
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next video"
            onClick={(e) => {
              e.stopPropagation();
              setActive((a) => (a !== null ? (a + 1) % products.length : a));
            }}
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/40 text-white items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
