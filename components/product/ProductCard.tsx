"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Eye, Star } from "lucide-react";
import type { Product } from "@/types";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useToastStore } from "@/store/toastStore";

interface ProductCardProps {
  product: Product;
  index?: number;
  onQuickView?: (product: Product) => void;
}

const inr = (n: number) =>
  `₹ ${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function ProductCard({ product, index = 0, onQuickView }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const addToast = useToastStore((s) => s.addToast);
  const isWished = has(product.id);
  const unavailable = !product.inStock || product.isComingSoon;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (unavailable) return;
    addItem(product);
    addToast(`"${product.title}" added to cart!`, "success");
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
    addToast(
      isWished ? "Removed from wishlist" : `"${product.title}" saved to your wishlist`,
      isWished ? "info" : "success"
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.07, ease: "easeOut" }}
      className="h-full"
    >
      <div className="group flex flex-col h-full bg-white rounded-2xl p-3 sm:p-4 border border-gray-200 hover:border-[#A8D0DE] hover:shadow-[0_18px_40px_rgba(31,34,102,0.16)] transition-all duration-500">
        <Link href={`/product/${product.slug}`} className="block">
          {/* Square image */}
          <div className="shine relative aspect-square w-full overflow-hidden rounded-lg bg-[#F6F8F9]">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              loading="lazy"
            />
            {product.isComingSoon && (
              <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-semibold bg-gray-900/85 text-white">
                Coming Soon
              </span>
            )}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleWishlist}
              type="button"
              aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
              className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center border border-gray-100"
            >
              <Heart
                size={15}
                className={isWished ? "text-[#1F2266] fill-[#1F2266]" : "text-gray-400 hover:text-[#1F2266]"}
              />
            </motion.button>
            {onQuickView && (
              <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onQuickView(product);
                  }}
                  className="pointer-events-auto bg-white/95 text-xs font-semibold px-3 py-1.5 rounded-full text-gray-800 shadow-md hover:bg-white flex items-center gap-1.5"
                >
                  <Eye size={12} />
                  <span>Quick View</span>
                </button>
              </div>
            )}
          </div>

          {/* Title — 2 lines, like the reference store */}
          <h3 className="mt-3 text-sm sm:text-[15px] text-gray-800 leading-snug line-clamp-2 min-h-[2.6em] group-hover:text-[#1F2266] transition-colors">
            {product.title}
          </h3>

          {/* Rating — black stars + count */}
          {product.reviewCount > 0 && (
            <div className="mt-1.5 flex items-center gap-1.5">
              <span className="flex gap-0.5 text-gray-900">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={i < Math.round(product.rating) ? "fill-gray-900" : "text-gray-300"}
                  />
                ))}
              </span>
              <span className="text-xs text-gray-500">({product.reviewCount})</span>
            </div>
          )}

          {/* Price — sale price + struck MRP */}
          <div className="mt-2 flex items-baseline gap-2 flex-wrap">
            <span className="text-[15px] sm:text-base font-semibold text-gray-900">
              {inr(product.salePrice ?? product.price)}
            </span>
            {product.salePrice && product.salePrice < product.price && (
              <span className="text-[13px] text-gray-400 line-through">{inr(product.price)}</span>
            )}
          </div>
        </Link>

        {/* Add to cart — outline style, like the reference store */}
        <div className="mt-3">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={unavailable}
            className="px-4 py-2 rounded-md border-[1.5px] border-[#1F2266] text-[#1F2266] text-[13px] font-semibold bg-white hover:bg-[#1F2266] hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#1F2266]"
          >
            {product.isComingSoon ? "Coming Soon" : !product.inStock ? "Out of Stock" : "Add to cart"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
