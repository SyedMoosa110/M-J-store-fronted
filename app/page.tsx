import React from "react";
import HeroSlider from "@/components/home/HeroSlider";
import ValuePropsStrip from "@/components/home/ValuePropsStrip";
import FeaturedPromoTriplet from "@/components/home/FeaturedPromoTriplet";
import CategoryCircles from "@/components/home/CategoryCircles";
import ProductGridSection from "@/components/home/ProductGridSection";
import MarqueeTicker from "@/components/home/MarqueeTicker";
import BentoPromoMosaic from "@/components/home/BentoPromoMosaic";
import FeaturedDealCountdown from "@/components/home/FeaturedDealCountdown";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import InstagramShopStrip from "@/components/home/InstagramShopStrip";
import {
  PRODUCTS,
  getRecommendedProducts,
  getBestSellingProducts,
} from "@/data/products";

export default function HomePage() {
  const recommendedProducts = getRecommendedProducts();
  const bestSellingProducts = getBestSellingProducts();

  return (
    <>
      <HeroSlider />
      <ValuePropsStrip />
      <FeaturedPromoTriplet />
      <CategoryCircles />

      <ProductGridSection
        title="Highly Recommended"
        subtitle="Workstation, audio, and mixed-reality units stocked in Clifton, Karachi for 2–5 day nationwide COD"
        viewAllHref="/shop?sort=recommended"
        products={recommendedProducts}
        allCatalogProducts={PRODUCTS}
        enableFilterTabs
      />

      <MarqueeTicker />
      <BentoPromoMosaic />

      <ProductGridSection
        title="Best Selling Products"
        subtitle="Most reordered headphones, full-frame cameras, mechanical keyboards, and 4K displays"
        viewAllHref="/shop?sort=top-rated"
        products={bestSellingProducts}
      />

      <FeaturedDealCountdown />
      <TestimonialsCarousel />
      <InstagramShopStrip />
    </>
  );
}
