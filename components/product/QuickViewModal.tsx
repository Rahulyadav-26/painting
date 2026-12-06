"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Heart, ShoppingCart, Sparkles } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useToastStore } from "@/store/toastStore";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [deliveryOption, setDeliveryOption] = useState<"digital" | "physical">("digital");
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const addToast = useToastStore((s) => s.addToast);

  if (!product) return null;

  const isWished = has(product.id);
  const discountPct = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : null;

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addItem(product, 1, deliveryOption);
    addToast(
      `"${product.title}" (${deliveryOption === "digital" ? "Digital Download" : "Physical Delivery"}) added to cart! 🎨`,
      "success"
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full border border-sky-100 shadow-2xl z-10 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-sky-50 hover:bg-sky-100 text-gray-500 hover:text-[#1F2266] flex items-center justify-center transition-colors"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#EDF4F7] border border-sky-100">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover"
              sizes="320px"
            />
            {product.isComingSoon ? (
              <span className="absolute top-3 left-3 bg-gradient-to-r from-[#1F2266] to-[#23286B] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase shadow-md flex items-center gap-1">
                <Sparkles size={11} className="text-yellow-200" />
                Coming Soon
              </span>
            ) : discountPct ? (
              <span className="absolute top-3 left-3 bg-[#FF5722] text-white text-[10px] font-black px-2.5 py-1 rounded-lg uppercase">
                {discountPct}% OFF
              </span>
            ) : null}
          </div>

          {/* Details */}
          <div className="flex flex-col gap-2.5 text-xs text-gray-600">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1F2266] bg-sky-50 px-2.5 py-0.5 rounded-full self-start">
              {product.category}
            </span>

            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug"
            >
              {product.title}
            </h2>

            <p className="text-gray-500">
              Art by <strong>{product.artist}</strong> • {product.size}
            </p>

            <div className="flex items-baseline gap-2 py-1">
              {product.salePrice ? (
                <>
                  <span className="text-xl font-black text-[#1F2266]">
                    {formatPrice(product.salePrice, product.currency)}
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    {formatPrice(product.price, product.currency)}
                  </span>
                </>
              ) : (
                <span className="text-xl font-black text-gray-900">
                  {formatPrice(product.price, product.currency)}
                </span>
              )}
            </div>

            <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-center justify-between gap-2 mt-1">
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    product.isComingSoon
                      ? "bg-[#1F2266] animate-pulse"
                      : product.inStock
                      ? "bg-[#10B981]"
                      : "bg-gray-400"
                  }`}
                />
                <span
                  className={`text-[11px] font-semibold ${
                    product.isComingSoon
                      ? "text-[#1F2266]"
                      : product.inStock
                      ? "text-[#10B981]"
                      : "text-gray-400"
                  }`}
                >
                  {product.isComingSoon
                    ? "Coming Soon — In Creation ✨"
                    : product.inStock
                    ? "In Stock — Ready to ship"
                    : "Sold Out"}
                </span>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-[#171B4D] border border-sky-100">
                No returns
              </span>
            </div>

            {/* Delivery Medium Option in QuickView */}
            {!product.isComingSoon && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setDeliveryOption("digital")}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    deliveryOption === "digital"
                      ? "border-[#1F2266] bg-[#EDF4F7] ring-1 ring-[#1F2266]"
                      : "border-gray-200 bg-gray-50/50 hover:bg-white"
                  }`}
                >
                  <span className="text-[11px] font-bold text-gray-800 flex items-center gap-1">
                    <span>📱</span> Digital PDF
                  </span>
                  <span className="text-[9px] text-gray-500 block leading-tight mt-0.5">
                    High-Res Files
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryOption("physical")}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    deliveryOption === "physical"
                      ? "border-[#1F2266] bg-[#EDF4F7] ring-1 ring-[#1F2266]"
                      : "border-gray-200 bg-gray-50/50 hover:bg-white"
                  }`}
                >
                  <span className="text-[11px] font-bold text-gray-800 flex items-center gap-1">
                    <span>📦</span> Physical Print
                  </span>
                  <span className="text-[9px] text-gray-500 block leading-tight mt-0.5">
                    Doorstep Courier
                  </span>
                </button>
              </div>
            )}

            <div className="flex items-center gap-3 pt-3">
              {product.isComingSoon ? (
                <Link
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#EDF4F7] to-[#EDF4F7] hover:from-[#EDF4F7] hover:to-[#DCE9EF] text-[#171B4D] border border-[#C9DEE8] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                >
                  <Sparkles size={13} className="text-[#23286B]" />
                  <span>Coming Soon • View Details</span>
                </Link>
              ) : (
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="btn-pill btn-primary flex-1 py-2.5 text-xs flex items-center justify-center gap-1.5"
                >
                  <ShoppingCart size={14} /> Add to Cart
                </button>
              )}

              <button
                onClick={() => {
                  toggle(product.id);
                  addToast(
                    isWished ? "Removed from wishlist" : `"${product.title}" saved ♥`,
                    isWished ? "info" : "success"
                  );
                }}
                className="w-10 h-10 rounded-full border border-sky-200 flex items-center justify-center hover:bg-sky-50 transition-colors"
                aria-label="Wishlist"
              >
                <Heart
                  size={16}
                  className={
                    isWished
                      ? "text-[#1F2266] fill-[#1F2266]"
                      : "text-gray-400 hover:text-[#1F2266]"
                  }
                />
              </button>
            </div>

            <Link
              href={`/product/${product.slug}`}
              onClick={onClose}
              className="text-center text-[11px] text-[#1F2266] font-semibold hover:underline pt-1"
            >
              View Full Artwork Specs & Provenance →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
