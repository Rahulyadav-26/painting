"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    image: "/images/theme/whimsy-hero.jpg",
    title: "Whimsical Art for Dreamers",
    subtitle: "Digital planners, stickers & coloring pages — delivered instantly",
    href: "/shop",
    align: "left" as const,
  },
  {
    image: "/images/products/autumn-daily-planner-aesthetic-flatlay.jpg",
    title: "Autumn Harvest Daily Planner",
    subtitle: "Plan your days the cozy way — print it or use it on your tablet",
    href: "/product/autumn-harvest-digital-daily-planner",
    align: "left" as const,
  },
  {
    image: "/images/theme/glimpse-castle.jpg",
    title: "Fairytale Coloring Pages",
    subtitle: "Storybook illustrations to print, colour and unwind",
    href: "/shop?category=Coloring%20pages",
    align: "left" as const,
  },
  {
    image: "/images/products/cozy-winter-watercolor-sticker-sheet.jpg",
    title: "Cozy Winter Sticker Sheet",
    subtitle: "Hand-painted watercolor stickers — physical & digital",
    href: "/product/cozy-winter-watercolor-sticker-sheet",
    align: "left" as const,
  },
  {
    image: "/images/studio-craft.jpg",
    title: "Made by Independent Artists",
    subtitle: "Original artwork, made with love in our little studio",
    href: "/about",
    align: "left" as const,
  },
];

export default function BrustroHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[active];

  return (
    <section className="relative w-full overflow-hidden bg-[#EDF4F7]">
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/6] lg:aspect-[5.3/1] max-h-[420px] min-h-[240px]">
        {slides.map((s, i) => (
          <div
            key={s.image}
            className={`absolute inset-0 transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          >
            <Image src={s.image} alt={s.title} fill priority={i === 0} className="object-cover" sizes="100vw" />
          </div>
        ))}
        {/* Text block */}
        <div className="absolute inset-0 flex items-center">
          <div className="container">
            <div key={active} className="max-w-md bg-white/85 backdrop-blur-sm rounded-xl p-5 sm:p-7 shadow-sm">
              <h1 className="text-2xl sm:text-4xl font-bold text-[#1F2430] leading-tight">{slide.title}</h1>
              <p className="mt-2 text-sm sm:text-[15px] text-gray-600">{slide.subtitle}</p>
              <Link
                href={slide.href}
                className="inline-block mt-4 px-6 py-2.5 rounded-full bg-[#1F2266] text-white text-sm font-semibold hover:bg-[#171B4D] transition-colors"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Slide ${i + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${i === active ? "bg-[#1F2266]" : "bg-white/80 border border-gray-300"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
