"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown, User } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useAuthStore } from "@/store/authStore";

/* ── Category columns for the Shop mega-menu ── */
const megaMenu = [
  {
    heading: "Digital Products",
    links: [
      { href: "/shop?category=Daily%20Planner", label: "Daily Planner" },
      { href: "/shop?category=Notes", label: "Notes & Sheets" },
      { href: "/shop?category=Stickers", label: "Sticker Packs" },
      { href: "/shop?category=Coloring%20pages", label: "Coloring Pages" },
    ],
  },
  {
    heading: "Art & Prints",
    links: [
      { href: "/shop?category=Painting", label: "Paintings" },
      { href: "/shop", label: "All Products" },
      { href: "/shop?sale=true", label: "On Sale" },
    ],
  },
  {
    heading: "Help",
    links: [
      { href: "/account", label: "Track Order" },
      { href: "/shipping", label: "Shipping & Downloads" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
];

const menuItems = [
  { href: "/", label: "Home" },
  { href: "/shop?category=Daily%20Planner", label: "Planners" },
  { href: "/shop?category=Stickers", label: "Stickers" },
  { href: "/shop?category=Coloring%20pages", label: "Coloring Pages" },
  { href: "/shop?category=Painting", label: "Paintings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [mounted, setMounted] = useState(false);

  const totalItems = useCartStore((s) => s.totalItems());
  const wishlistCount = useWishlistStore((s) => s.ids.length);
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const checkAuth = useAuthStore((s) => s.checkAuth);

  useEffect(() => {
    setMounted(true);
    checkAuth();
    const handler = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [checkAuth]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      window.location.href = `/shop?q=${encodeURIComponent(searchVal.trim())}`;
    }
  };

  return (
    <>
      {/* ── Scroll progress — thin gradient line at the very top ── */}
      <div
        className="fixed top-0 left-0 h-[3px] z-[70] bg-gradient-to-r from-[#1F2266] via-[#5B8DB8] to-[#A8D0DE] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
      {/* ── Announcement bar — deep navy, single static line ── */}
      <div className="bg-[#1F2266] text-white text-center text-[12px] sm:text-[13px] py-2 px-4">
        Instant digital delivery on your email&nbsp;&nbsp;•&nbsp;&nbsp;Free shipping on physical orders above ₹500
      </div>

      {/* ── Sticky header ── */}
      <header
        className="sticky top-0 z-40 bg-white transition-shadow duration-300"
        style={{ boxShadow: scrolled ? "0 4px 18px rgba(31,34,102,0.12)" : "none" }}
      >
        {/* Row 1: logo · wide search · icons */}
        <div className="border-b border-gray-100">
          <div className="container flex items-center gap-4 sm:gap-8 h-[72px]">
            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 flex items-center justify-center text-gray-700"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Logo */}
            <Link href="/" className="shrink-0 leading-none flex items-center gap-2.5">
              <span className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-2 ring-[#A8D0DE] shadow-sm shrink-0">
                <Image src="/images/profile-pic.jpg" alt="Minted Whimsy" fill className="object-cover" sizes="48px" priority />
              </span>
              <span>
                <span className="block text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#1F2266] uppercase">
                  Minted Whimsy
                </span>
                <span className="block text-[8.5px] uppercase tracking-[0.3em] text-gray-500 font-semibold mt-1">
                  Digital Art &amp; Stationery
                </span>
              </span>
            </Link>

            {/* Wide centred search (desktop) */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-2xl mx-auto relative">
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Search on Minted Whimsy"
                className="w-full h-11 pl-4 pr-12 rounded-md bg-[#F2F7F9] border border-[#DCE9EF] text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1F2266]/30 focus:border-[#1F2266]"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-0 top-0 h-11 w-11 flex items-center justify-center text-[#1F2266]"
              >
                <Search size={18} />
              </button>
            </form>

            {/* Right icons */}
            <div className="flex items-center gap-1 sm:gap-2 ml-auto">
              <Link
                href={isAuthenticated ? "/account" : "/login"}
                aria-label={isAuthenticated ? "Account" : "Log in"}
                className="w-10 h-10 flex items-center justify-center text-gray-700 hover:text-[#1F2266] hover:scale-110 transition-all duration-300"
              >
                {mounted && isAuthenticated && user?.name ? (
                  <span className="w-7 h-7 rounded-full bg-[#1F2266] text-white flex items-center justify-center text-xs font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                ) : (
                  <User size={21} strokeWidth={1.7} />
                )}
              </Link>
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative w-10 h-10 flex items-center justify-center text-gray-700 hover:text-[#1F2266] hover:scale-110 transition-all duration-300"
              >
                <Heart size={21} strokeWidth={1.7} />
                {mounted && wishlistCount > 0 && (
                  <span className="absolute top-0.5 right-0 min-w-4 h-4 px-0.5 rounded-full bg-[#1F2266] text-white text-[9px] font-bold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link
                href="/cart"
                aria-label="Cart"
                className="relative w-10 h-10 flex items-center justify-center text-gray-700 hover:text-[#1F2266] hover:scale-110 transition-all duration-300"
              >
                <ShoppingBag size={21} strokeWidth={1.7} />
                {mounted && totalItems > 0 && (
                  <span className="absolute top-0.5 right-0 min-w-4 h-4 px-0.5 rounded-full bg-[#1F2266] text-white text-[9px] font-bold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile search */}
          <form onSubmit={handleSearchSubmit} className="md:hidden container pb-3 relative">
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search on Minted Whimsy"
              className="w-full h-10 pl-4 pr-11 rounded-md bg-[#F2F7F9] border border-[#DCE9EF] text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1F2266]/30"
            />
            <button type="submit" aria-label="Search" className="absolute right-6 top-0 h-10 w-10 flex items-center justify-center text-[#1F2266]">
              <Search size={17} />
            </button>
          </form>
        </div>

        {/* Row 2: centred category menu (desktop) */}
        <nav className="hidden lg:block border-b border-gray-100">
          <div className="container flex items-center justify-center gap-8 h-11">
            {/* Shop with mega dropdown */}
            <div className="relative group h-11 flex items-center">
              <Link href="/shop" className="link-underline flex items-center gap-1 text-[15px] text-gray-800 hover:text-[#1F2266] font-medium">
                Shop <ChevronDown size={14} className="text-gray-400 transition-transform duration-300 group-hover:rotate-180" />
              </Link>
              <div className="absolute left-1/2 -translate-x-1/2 top-11 w-[560px] bg-[#EDF4F7] border border-[#DCE9EF] rounded-b-lg shadow-[0_24px_50px_rgba(31,34,102,0.16)] p-6 grid grid-cols-3 gap-6 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-50">
                {megaMenu.map((col) => (
                  <div key={col.heading}>
                    <p className="text-[13px] font-bold text-[#1F2430] mb-2.5">{col.heading}</p>
                    <ul className="space-y-1.5">
                      {col.links.map((l) => (
                        <li key={l.href + l.label}>
                          <Link href={l.href} className="text-[13.5px] text-gray-600 hover:text-[#1F2266]">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            {menuItems.map((item) => (
              <Link key={item.href + item.label} href={item.href} className="link-underline text-[15px] text-gray-800 hover:text-[#1F2266] font-medium transition-colors">
                {item.label}
              </Link>
            ))}
            <Link href="/shop?sale=true" className="link-underline text-[15px] text-[#1F2266] font-semibold">
              Offers
            </Link>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav className="lg:hidden border-b border-gray-100 bg-white animate-menu-in">
            <div className="container py-3 flex flex-col">
              <Link href="/shop" onClick={() => setMobileOpen(false)} className="py-2.5 text-[15px] font-semibold text-gray-800 border-b border-gray-50">
                Shop — All Products
              </Link>
              {menuItems.map((item) => (
                <Link key={item.href + item.label} href={item.href} onClick={() => setMobileOpen(false)} className="py-2.5 text-[15px] text-gray-700 border-b border-gray-50">
                  {item.label}
                </Link>
              ))}
              <Link href="/shop?sale=true" onClick={() => setMobileOpen(false)} className="py-2.5 text-[15px] font-semibold text-[#1F2266]">
                Offers
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
