"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import BrustroHero from "@/components/home/BrustroHero";
import CategoryCircles from "@/components/home/CategoryCircles";
import VideoStrip from "@/components/home/VideoStrip";
import { NewArrivalsBand, BestSellers, ArtTiles, CustomerReviews, InstagramStrip, UspStrip } from "@/components/home/BrustroSections";
import QuickViewModal from "@/components/product/QuickViewModal";
import type { Product } from "@/types";

export default function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <MainLayout>
      {/* 1. Full-width hero carousel */}
      <BrustroHero />

      {/* 2. Shop by categories — pastel circles */}
      <CategoryCircles />

      {/* 2b. Shoppable video strip — pale blue band, no heading */}
      <VideoStrip />

      {/* 3. New arrivals — pale blue band */}
      <NewArrivalsBand onQuickView={setQuickViewProduct} />

      {/* 4. Best sellers — white band */}
      <BestSellers onQuickView={setQuickViewProduct} />

      {/* 5. Art section tiles */}
      <ArtTiles />

      {/* 6. Customer reviews — watercolour carousel */}
      <CustomerReviews />

      {/* 7. Instagram strip */}
      <InstagramStrip />

      {/* 8. USP strip */}
      <UspStrip />

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </MainLayout>
  );
}
