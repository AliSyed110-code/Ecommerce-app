import HeroCarousel from "../components/home/HeroCarousel";
import FeaturesSection from "../components/home/FeaturesSection";
import PromoGrid from "../components/home/PromoGrid";
import FeaturedProducts from "../components/home/FeaturedProducts";
import CategoriesSection from "../components/home/CategoriesSection";
import BestSellers from "../components/home/BestSellers";
import TrendingCollection from "../components/home/TrendingCollection";
import Testimonials from "../components/home/Testimonials";
import BrandsCarousel from "../components/home/BrandsCarousel";
import Newsletter from "../components/home/Newsletter";

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <FeaturesSection />
      <PromoGrid />
      <FeaturedProducts />
      <CategoriesSection />
      <BestSellers />
      <TrendingCollection />
      <Testimonials />
      <BrandsCarousel />
      <Newsletter />
    </>
  );
}
