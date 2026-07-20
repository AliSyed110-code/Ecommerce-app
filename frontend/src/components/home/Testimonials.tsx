import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/pagination";
import { testimonials } from "../../data/content";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Rating from "../ui/Rating";

export default function Testimonials() {
  return (
    <Section id="testimonials" tone="muted">
      <SectionHeading
        eyebrow="Loved by Customers"
        title="What Our Shoppers Say"
        subtitle="Over 50,000 happy customers and counting."
        align="center"
      />
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="!pb-12"
      >
        {testimonials.map((t) => (
          <SwiperSlide key={t.id} className="h-auto">
            <figure className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-[var(--shadow-soft)] dark:border-slate-800 dark:bg-slate-900">
              <FaQuoteLeft className="h-7 w-7 text-primary-200 dark:text-primary-900" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                “{t.quote}”
              </blockquote>
              <Rating value={t.rating} size="md" className="mt-4" />
              <figcaption className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </Section>
  );
}
