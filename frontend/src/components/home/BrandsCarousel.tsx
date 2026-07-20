import { brands } from "../../data/content";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

export default function BrandsCarousel() {
  const loop = [...brands, ...brands];

  return (
    <Section id="brands">
      <SectionHeading
        title="Shop Your Favourite Brands"
        align="center"
        subtitle="We partner with the world's most trusted names."
      />
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {loop.map((brand, i) => {
            const Icon = brand.icon;
            return (
              <div
                key={`${brand.id}-${i}`}
                className="flex shrink-0 items-center gap-3 pr-12 text-slate-400 transition-colors hover:text-primary-600 dark:text-slate-500 dark:hover:text-primary-400"
                aria-hidden={i >= brands.length}
              >
                <Icon className="h-9 w-9" />
                <span className="text-xl font-bold tracking-tight">
                  {brand.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
