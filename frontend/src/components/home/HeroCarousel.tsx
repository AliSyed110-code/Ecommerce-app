import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import { FaArrowRight, FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { heroSlides } from "../../data/content";
import { cn } from "../../lib/cn";

export default function HeroCarousel() {
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);

  const arrow =
    "absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-900 shadow-lg backdrop-blur transition-all hover:scale-105 hover:text-primary-600 lg:grid";

  return (
    <section aria-label="Featured promotions" className="relative overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        loop
        speed={900}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        navigation={{ prevEl, nextEl }}
        pagination={{ clickable: true }}
        className="hero-swiper h-[78vh] min-h-[460px] w-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <img
                src={slide.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-r",
                  slide.align === "center"
                    ? "from-black/70 via-black/45 to-black/70"
                    : "from-black/80 via-black/45 to-transparent",
                )}
              />
              <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">
                <div
                  className={cn(
                    "max-w-xl text-white",
                    slide.align === "center" && "mx-auto text-center",
                  )}
                >
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="inline-block rounded-full bg-brand px-4 py-1.5 text-xs font-bold uppercase tracking-widest shadow-[var(--shadow-glow)]"
                  >
                    {slide.eyebrow}
                  </motion.span>
                  <motion.h1
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl text-balance"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className={cn(
                      "mt-4 text-base text-slate-200 sm:text-lg",
                      slide.align === "center" && "mx-auto max-w-lg",
                    )}
                  >
                    {slide.description}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className={cn(
                      "mt-8 flex flex-wrap gap-3",
                      slide.align === "center" && "justify-center",
                    )}
                  >
                    <a
                      href={slide.href}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-lg transition-transform hover:scale-105"
                    >
                      {slide.cta}
                      <FaArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href="#categories"
                      className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white/10"
                    >
                      Browse Categories
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        ref={setPrevEl}
        aria-label="Previous slide"
        className={`${arrow} left-6`}
      >
        <FaAngleLeft className="h-5 w-5" />
      </button>
      <button
        ref={setNextEl}
        aria-label="Next slide"
        className={`${arrow} right-6`}
      >
        <FaAngleRight className="h-5 w-5" />
      </button>
    </section>
  );
}
