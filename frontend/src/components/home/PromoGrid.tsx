import { FaArrowRight } from "react-icons/fa6";
import { promoTiles } from "../../data/content";
import { cn } from "../../lib/cn";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function PromoGrid() {
  return (
    <Section id="promos">
      <SectionHeading
        eyebrow="Collections"
        title="Shop the Edit"
        subtitle="Curated categories with the season's best offers."
      />
      <div className="grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[230px] md:grid-cols-3 [grid-auto-flow:dense]">
        {promoTiles.map((tile, i) => (
          <Reveal
            key={tile.id}
            delay={i * 0.05}
            className={cn(tile.span)}
          >
            <a
              href={tile.href}
              className="group relative flex h-full w-full overflow-hidden rounded-2xl shadow-[var(--shadow-soft)]"
            >
              <img
                src={tile.image}
                alt={tile.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <span className="absolute right-4 top-4 rounded-full bg-rose-500 px-3 py-1 text-xs font-bold text-white shadow">
                {tile.discount}
              </span>
              <div className="relative mt-auto p-5 text-white">
                <h3 className="text-xl font-semibold tracking-tight">
                  {tile.title}
                </h3>
                <p className="mt-1 text-sm text-slate-200">{tile.subtitle}</p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:gap-3 group-hover:opacity-100">
                  Shop Now <FaArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
