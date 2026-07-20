import { motion } from "framer-motion";
import { categories } from "../../data/content";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

export default function CategoriesSection() {
  return (
    <Section id="categories" tone="muted">
      <SectionHeading
        eyebrow="Browse"
        title="Shop by Category"
        subtitle="Find exactly what you're looking for across our most popular departments."
        align="center"
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category, i) => {
          const Icon = category.icon;
          return (
            <motion.a
              key={category.id}
              href={category.href}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white dark:bg-primary-950/50 dark:text-primary-400">
                <Icon className="h-7 w-7" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-xs text-slate-400">
                  {category.count.toLocaleString()} products
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>
    </Section>
  );
}
