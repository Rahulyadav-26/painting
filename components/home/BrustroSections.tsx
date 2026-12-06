"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, Zap, ShieldCheck, Truck, Sparkles, ArrowRight } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { products, getNewArrivals } from "@/data/products";
import type { Product } from "@/types";

/* ── NEW ARRIVALS — pale blue band, white cards, navy pill ── */
export function NewArrivalsBand({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const items = getNewArrivals();
  return (
    <section className="py-14 sm:py-[72px] bg-[#A8D0DE]">
      <div className="container">
        <h2 className="text-center text-[clamp(1.4rem,3vw,2rem)] font-bold uppercase tracking-[0.05em] text-white mb-10">
          New Arrivals
        </h2>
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
        <div className="section-heading mb-10">
          <h2>Best Sellers</h2>
        </div>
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
        <div className="section-heading mb-10">
          <h2>Art Section</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {tiles.map((t) => (
            <Link key={t.label} href={t.href} className="group relative rounded-2xl overflow-hidden aspect-[4/5] block">
              <Image src={t.image} alt={t.label} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 1024px) 50vw, 25vw" loading="lazy" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4 pt-10 text-white text-[15px] font-semibold">
                {t.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CUSTOMER REVIEWS ── */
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

export function CustomerReviews() {
  return (
    <section className="py-14 sm:py-[72px] bg-white">
      <div className="container">
        <div className="section-heading">
          <h2>Customer Reviews</h2>
        </div>
        <p className="text-center text-gray-500 mt-3 mb-10">What Our Happy Customers are Saying</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.map((r) => (
            <div key={r.author} className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 flex flex-col">
              <p className="font-bold text-[15px] text-gray-900">{r.product}</p>
              <span className="flex gap-0.5 text-gray-900 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-gray-900" />
                ))}
              </span>
              <p className="text-sm text-gray-600 leading-relaxed mt-3 flex-1">{r.quote}</p>
              <h3 className="text-sm font-bold text-gray-900 mt-5">{r.author}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── USP STRIP — 4 pale cards ── */
const usps = [
  {
    icon: Zap,
    title: "Instant Delivery",
    text: "Digital products are delivered to your email right after payment is verified.",
    href: "/shipping",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    text: "Pay safely with UPI or through the Razorpay payment gateway.",
    href: "/faq",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    text: "Enjoy free shipping on all physical orders above ₹500.",
    href: "/shipping",
  },
  {
    icon: Sparkles,
    title: "New Arrivals",
    text: "Discover the latest additions to your creative essentials collection.",
    href: "/shop",
  },
];

export function UspStrip() {
  return (
    <section className="pb-14 sm:pb-[72px] bg-white">
      <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {usps.map((u) => (
          <div key={u.title} className="rounded-xl bg-[#EAF3F7] p-6 text-center">
            <u.icon size={26} className="mx-auto text-[#1F2266]" strokeWidth={1.6} />
            <h3 className="mt-3 font-bold text-[15px] text-gray-900">{u.title}</h3>
            <p className="mt-1.5 text-[13.5px] text-gray-600 leading-relaxed">{u.text}</p>
            <Link href={u.href} className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#1F2266] hover:gap-2 transition-all">
              Read More <ArrowRight size={13} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
