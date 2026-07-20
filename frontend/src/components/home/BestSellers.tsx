import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/navigation";
import { bestSellers } from "../../data/catalog";
import { useStoreProducts } from "../../hooks/useStoreProducts";
import { useQuickView } from "../../hooks/useQuickView";
import { addToCart } from "../../lib/cart";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "../ui/ProductCard";

export default function BestSellers() {
  const products = useStoreProducts(bestSellers);
  const { open: openQuickView } = useQuickView();
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);

  const arrow =
    "grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:border-primary-600 hover:bg-primary-600 hover:text-white disabled:opacity-40 dark:border-slate-700 dark:text-slate-200";

  return (
    <Section id="best-sellers" tone="muted">
      <SectionHeading
        eyebrow="Most Loved"
        title="Best Sellers"
        subtitle="Tried, tested and adored by thousands of customers."
        action={
          <div className="flex gap-2">
            <button ref={setPrevEl} className={arrow} aria-label="Previous">
              <FaAngleLeft className="h-4 w-4" />
            </button>
            <button ref={setNextEl} className={arrow} aria-label="Next">
              <FaAngleRight className="h-4 w-4" />
            </button>
          </div>
        }
      />
      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl, nextEl }}
        spaceBetween={24}
        slidesPerView={1.25}
        breakpoints={{
          480: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
        className="!py-2"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="h-auto">
            <ProductCard
              product={product}
              onAddToCart={(p) => addToCart(p.id, p.name)}
              onQuickView={openQuickView}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Section>
  );
}
