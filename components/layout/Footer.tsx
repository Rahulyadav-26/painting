"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, Check } from "lucide-react";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const knowUs = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/shipping", label: "Shipping & Downloads" },
  { href: "/faq", label: "FAQ" },
  { href: "/care", label: "Product Care" },
  { href: "/terms", label: "Terms and Conditions" },
];

const yourAccount = [
  { href: "/account", label: "My Account" },
  { href: "/account", label: "Orders" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/cart", label: "Cart" },
  { href: "/login", label: "Log In" },
  { href: "/register", label: "Register" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <footer className="bg-[#1F2266] text-white">
      <div className="container pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand + Newsletter */}
          <div>
            <Link href="/" className="leading-none inline-flex items-center gap-3">
              <span className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#A8D0DE] shadow-sm shrink-0 bg-white">
                <Image src="/images/profile-pic.jpg" alt="Minted Whimsy" fill className="object-cover" sizes="48px" />
              </span>
              <span>
                <span className="block text-[24px] font-extrabold tracking-tight uppercase text-white">
                  Minted Whimsy
                </span>
                <span className="block text-[8.5px] uppercase tracking-[0.3em] text-[#A8D0DE] font-semibold mt-1">
                  Digital Art &amp; Stationery
                </span>
              </span>
            </Link>
            <h4 className="mt-7 text-[13px] font-bold uppercase tracking-wider text-[#A8D0DE]">
              Our Newsletter
            </h4>
            <p className="text-sm text-white/85 mt-2">Sign up to get exclusive offers!</p>
            {subscribed ? (
              <p className="mt-3 flex items-center gap-2 text-sm text-[#A8D0DE] font-medium">
                <Check size={16} /> Thank you for subscribing!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex max-w-xs">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="flex-1 min-w-0 h-10 px-3 rounded-l-md bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 px-4 rounded-r-md bg-[#A8D0DE] text-[#1F2266] text-sm font-bold hover:bg-[#8FC0D4] transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
            <p className="text-[13px] text-white/70 leading-relaxed mt-5 max-w-xs">
              Whimsical digital planners, stickers, coloring pages and art prints — made with love by independent artists.
            </p>
          </div>

          {/* Get to know us */}
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#A8D0DE]">Get To Know Us</h4>
            <ul className="mt-4 space-y-2.5">
              {knowUs.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-sm text-white/90 hover:text-[#A8D0DE] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Your account */}
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#A8D0DE]">Your Account</h4>
            <ul className="mt-4 space-y-2.5">
              {yourAccount.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-sm text-white/90 hover:text-[#A8D0DE] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact us */}
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#A8D0DE]">Contact Us</h4>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#A8D0DE] mb-1">Instagram</p>
                <a href="https://instagram.com/mintedwhimsy0" target="_blank" rel="noreferrer" className="text-white/90 hover:text-[#A8D0DE]">
                  @mintedwhimsy0
                </a>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#A8D0DE] mb-1">Email</p>
                <a href="mailto:mintedwhimsy0@gmail.com" className="text-white/90 hover:text-[#A8D0DE]">
                  mintedwhimsy0@gmail.com
                </a>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#A8D0DE] mb-1">Phone</p>
                <a href="tel:+919926398315" className="text-white/90 hover:text-[#A8D0DE]">
                  +91 99263 98315
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Social row */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <a href="https://instagram.com/mintedwhimsy0" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-[#1F2266] transition-colors">
              <InstagramIcon size={16} />
            </a>
            <a href="mailto:mintedwhimsy0@gmail.com" aria-label="Email" className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-[#1F2266] transition-colors">
              <Mail size={16} />
            </a>
            <a href="tel:+919926398315" aria-label="Phone" className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-[#1F2266] transition-colors">
              <Phone size={16} />
            </a>
          </div>
          <p className="text-[13px] text-white/70 text-center">
            Copyright 2026. Minted Whimsy | All Rights Reserved
          </p>
        </div>
      </div>

      {/* Giant watermark brand name — clipped at the footer's bottom edge */}
      <div aria-hidden="true" className="relative overflow-hidden select-none pointer-events-none">
        <p className="text-center font-extrabold leading-[0.78] tracking-tight whitespace-nowrap text-[12.8vw] text-white/[0.07] translate-y-[17%]">
          MintedWhimsy
        </p>
      </div>
    </footer>
  );
}
