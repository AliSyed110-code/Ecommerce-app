import { FaArrowRight } from "react-icons/fa6";
import { trending } from "../../data/catalog";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

export default function TrendingCollection() {
  return (
    <Section id="trending">
      <SectionHeading
        eyebrow="Inspiration"
        title="Trending Now"
        subtitle="A curated, ever-changing wall of what's hot this week."
      />
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {trending.map((item) => (
          <a
            key={item.id}
            href="#"
            className="group relative block break-inside-avoid overflow-hidden rounded-2xl shadow-[var(--shadow-soft)]"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="w-full transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="p-4 text-white">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary-300">
                  {item.tag}
                </span>
                <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold">
                  {item.title}
                  <FaArrowRight className="h-3.5 w-3.5 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </h3>
              </div>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
