"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, Zap, ShieldCheck, Truck, Sparkles, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/ui/Reveal";
import { products, getNewArrivals } from "@/data/products";
import type { Product } from "@/types";

/* ── NEW ARRIVALS — pale blue band, white cards, navy pill ── */
export function NewArrivalsBand({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const items = getNewArrivals();
  return (
    <section className="py-14 sm:py-[72px] bg-[#A8D0DE]">
      <div className="container">
        <Reveal>
          <h2 className="text-center text-[clamp(1.4rem,3vw,2rem)] font-bold uppercase tracking-[0.05em] text-white mb-10">
            New Arrivals
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onQuickView={onQuickView} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/shop" className="inline-block px-7 py-3 rounded-full bg-[#1F2266] text-white text-sm font-semibold hover:bg-[#171B4D] transition-colors">
            View all products in the New Arrivals collection
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── BEST SELLERS — white band, same cards ── */
export function BestSellers({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const items = [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 4);
  return (
    <section className="py-14 sm:py-[72px] bg-white">
      <div className="container">
        <Reveal>
          <div className="section-heading mb-10">
            <h2>Best Sellers</h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onQuickView={onQuickView} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/shop" className="inline-block px-7 py-3 rounded-full bg-[#1F2266] text-white text-sm font-semibold hover:bg-[#171B4D] transition-colors">
            View all products in the Best Sellers collection
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── ART SECTION — 4 large image tiles ── */
const tiles = [
  { image: "/images/theme/whimsy-hero.jpg", label: "Digital Planners", href: "/shop?category=Daily%20Planner" },
  { image: "/images/products/festive-christmas-stickers-mockup-2.jpg", label: "Sticker Packs", href: "/shop?category=Stickers" },
  { image: "/images/theme/glimpse-castle.jpg", label: "Coloring Pages", href: "/shop?category=Coloring%20pages" },
  { image: "/images/products/powerful-krishna-black-painting-print.jpg", label: "Art Prints", href: "/shop?category=Painting" },
];

export function ArtTiles() {
  return (
    <section className="py-14 sm:py-[72px] bg-white">
      <div className="container">
        <Reveal>
          <div className="section-heading mb-10">
            <h2>Art Section</h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {tiles.map((t, i) => (
            <Reveal key={t.label} delay={i * 90}>
              <Link href={t.href} className="shine group relative rounded-2xl overflow-hidden aspect-[4/5] block shadow-sm hover:shadow-[0_20px_44px_rgba(31,34,102,0.22)] transition-shadow duration-500">
                <Image src={t.image} alt={t.label} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 1024px) 50vw, 25vw" loading="lazy" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4 pt-10 text-white text-[15px] font-semibold translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
                  {t.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CUSTOMER REVIEWS — Brustro-style carousel on a watercolour wash ── */
const reviews = [
  {
    product: "Digital Daily Planner",
    quote: "Minted Whimsy's art is like a warm hug! The attention to detail and whimsical style are truly magical.",
    author: "Emily R.",
  },
  {
    product: "Custom Artwork",
    quote: "Working with Minted Whimsy was a dream. They listened, understood my vision, and created something beyond beautiful!",
    author: "James L.",
  },
  {
    product: "Art Print",
    quote: "The print I ordered is absolutely stunning! You can feel the love in every little detail.",
    author: "Sophia M.",
  },
];

function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 36" className={className} fill="none" stroke="#1F2266" strokeWidth="1.6" aria-hidden="true">
      <path d="M2 34V20.5C2 9.7 8.6 2.6 19 1l1.2 5.4C14.6 7.6 11.4 10.6 10.8 14H19v20H2Zm26 0V20.5C28 9.7 34.6 2.6 45 1l1.2 5.4c-5.6 1.2-8.8 4.2-9.4 7.6H45v20H28Z" />
    </svg>
  );
}

export function CustomerReviews() {
  const [idx, setIdx] = useState(0);
  const r = reviews[idx];
  const go = (dir: number) => setIdx((i) => (i + dir + reviews.length) % reviews.length);
  return (
    <section
      className="py-14 sm:py-[72px]"
      style={{
        backgroundColor: "#F2FAFA",
        backgroundImage:
          "radial-gradient(420px 200px at 12% 0%, rgba(127,196,205,0.45), rgba(127,196,205,0) 70%)," +
          "radial-gradient(520px 240px at 88% 8%, rgba(127,196,205,0.4), rgba(127,196,205,0) 70%)," +
          "radial-gradient(600px 260px at 50% 115%, rgba(127,196,205,0.5), rgba(127,196,205,0) 70%)," +
          "radial-gradient(300px 150px at 95% 70%, rgba(94,178,190,0.35), rgba(94,178,190,0) 70%)," +
          "radial-gradient(280px 140px at 4% 78%, rgba(94,178,190,0.35), rgba(94,178,190,0) 70%)",
      }}
    >
      <div className="container">
        <div className="section-heading">
          <h2>Customer Reviews</h2>
        </div>
        <p className="text-center text-gray-500 mt-3">What Our Happy Customers are Saying</p>

        <div className="relative max-w-3xl mx-auto mt-10 text-center px-2 sm:px-10">
          <QuoteMark className="w-10 sm:w-12 absolute left-0 top-6 opacity-70" />
          <QuoteMark className="w-10 sm:w-12 absolute right-0 bottom-16 rotate-180 opacity-70" />

          <div key={idx} className="animate-fade-up">
            <p className="text-lg sm:text-xl text-gray-800 font-medium">{r.product}</p>
            <span className="flex gap-0.5 justify-center text-gray-900 mt-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="fill-gray-900" />
              ))}
            </span>
            <blockquote className="mt-5 text-xl sm:text-[26px] leading-snug sm:leading-snug text-gray-700 font-medium min-h-[120px]">
              {r.quote}
            </blockquote>
            <h3 className="text-base font-bold text-gray-900 mt-4">{r.author}</h3>
          </div>

          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="w-11 h-11 rounded-full border border-[#1F2266] text-[#1F2266] flex items-center justify-center hover:bg-[#1F2266] hover:text-white transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next review"
              className="w-11 h-11 rounded-full bg-[#1F2266] text-white flex items-center justify-center hover:bg-[#171B4D] transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── INSTAGRAM STRIP — pale blue band, 1 big + 4 small tiles ── */
const instaTiles = [
  { image: "/images/products/cozy-autumn-stickers-sheet.jpg", alt: "Cozy autumn sticker sheet" },
  { image: "/images/theme/glimpse-castle.jpg", alt: "Fairytale castle colouring art" },
  { image: "/images/products/cozy-whimsical-notes-mockup.jpg", alt: "Cozy whimsical note sheets" },
  { image: "/images/products/powerful-krishna-black-painting-print.jpg", alt: "Krishna painting print" },
];

export function InstagramStrip() {
  const ig = "https://www.instagram.com/mintedwhimsy0";
  return (
    <section className="py-12 sm:py-16 bg-[#A8D0DE]">
      <div className="container">
        <div className="flex items-center justify-center gap-4">
          <span className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white p-[3px] shadow-md shrink-0">
            <span className="relative block w-full h-full rounded-full overflow-hidden">
              <Image src="/images/profile-pic.jpg" alt="Minted Whimsy profile picture" fill className="object-cover" sizes="80px" />
            </span>
          </span>
          <div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-900 text-[15px] sm:text-base">mintedwhimsy0</span>
              <a
                href={ig}
                target="_blank"
                rel="noreferrer"
                className="bg-white text-gray-800 text-xs font-medium px-3 py-1.5 rounded-md shadow-sm hover:bg-gray-50 transition-colors"
              >
                Follow us
              </a>
            </div>
          </div>
        </div>
        <Reveal>
          <h2 className="text-center text-[clamp(1.5rem,3.4vw,2.4rem)] font-medium text-gray-900 mt-5">
            Follow us on Instagram
          </h2>
        </Reveal>

        <div className="grid grid-cols-4 grid-rows-2 gap-2 sm:gap-3 max-w-5xl mx-auto mt-8">
          <a href={ig} target="_blank" rel="noreferrer" className="relative col-span-2 row-span-2 rounded-xl overflow-hidden group block aspect-square sm:aspect-auto" aria-label="Watch our Krishna painting video on Instagram">
            <Image src="/images/products/powerful-krishna-black-painting-print.jpg" alt="Krishna painting in progress" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 40vw" loading="lazy" />
            <video
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="/videos/krishna-painting-process.mp4"
              poster="/images/products/powerful-krishna-black-painting-print.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <span className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.5-6.86a1.02 1.02 0 0 0 0-1.76L9.56 4.26A1.02 1.02 0 0 0 8 5.14Z" /></svg>
            </span>
          </a>
          {instaTiles.map((t) => (
            <a key={t.image} href={ig} target="_blank" rel="noreferrer" className="relative rounded-xl overflow-hidden group block aspect-square">
              <Image src={t.image} alt={t.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 1024px) 25vw, 20vw" loading="lazy" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── USP STRIP — 4 pale cards ── */
const usps = [
  {
    icon: Sparkles,
    title: "New Arrivals",
    text: "Discover the latest additions to your creative essentials collection.",
    href: "/shop",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    text: "Enjoy free shipping on all physical orders above ₹500.",
    href: "/shipping",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    text: "Shop with confidence and pay safely with UPI or card, right from your phone.",
    href: "/faq",
  },
  {
    icon: Zap,
    title: "Instant Delivery",
    text: "Digital products reach your email instantly, right after payment is verified.",
    href: "/shipping",
  },
];

export function UspStrip() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {usps.map((u, i) => (
          <Reveal key={u.title} delay={i * 90}>
            <div className="h-full rounded-md bg-[#EDF4F7] px-6 py-9 text-center transition-all duration-500 hover:-translate-y-1.5 hover:bg-[#E2EEF3] hover:shadow-[0_18px_38px_rgba(31,34,102,0.14)]">
              <u.icon size={34} className="mx-auto text-[#1F2266] transition-transform duration-500 hover:scale-110" strokeWidth={1.3} />
              <h3 className="mt-4 font-bold text-[17px] text-gray-900">{u.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{u.text}</p>
              <Link href={u.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gray-900 hover:text-[#1F2266] hover:gap-2.5 transition-all">
                Read More <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
