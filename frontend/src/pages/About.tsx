import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaBoxOpen,
  FaEarthAmericas,
  FaStar,
  FaGem,
  FaHandshake,
  FaLeaf,
  FaArrowRight,
} from "react-icons/fa6";
import { img } from "../data/images";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";

const stats = [
  { icon: FaUsers, value: "50K+", label: "Happy Customers" },
  { icon: FaBoxOpen, value: "8K+", label: "Products" },
  { icon: FaEarthAmericas, value: "40+", label: "Countries" },
  { icon: FaStar, value: "4.9", label: "Avg. Rating" },
];

const values = [
  {
    icon: FaGem,
    title: "Premium Quality",
    text: "Every product is curated and quality-checked so you only get the best.",
  },
  {
    icon: FaHandshake,
    title: "Customer First",
    text: "Friendly support, easy returns and a promise to always make it right.",
  },
  {
    icon: FaLeaf,
    title: "Responsible",
    text: "Thoughtful sourcing and sustainable packaging across our range.",
  },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden">
        <img
          src={img("about-hero", 1600, 600)}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/70 to-accent-600/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl text-balance"
          >
            Shopping, reimagined for the modern world
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-xl text-base text-primary-100 sm:text-lg"
          >
            Velora was born from a simple idea — that buying premium products
            online should feel effortless, beautiful and trustworthy.
          </motion.p>
        </div>
      </div>

      {/* Stats */}
      <Section className="!py-12">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <div className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-[var(--shadow-soft)] dark:border-slate-800 dark:bg-slate-900">
                <s.icon className="h-7 w-7 text-primary-600" />
                <span className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {s.value}
                </span>
                <span className="text-xs text-slate-400">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Story */}
      <Section tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <img
              src={img("about-story", 800, 600)}
              alt="Our team at work"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[var(--shadow-card)]"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Our Story
            </span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Built on craft, driven by customers
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              What started as a small team obsessed with great products has grown
              into a global store trusted by tens of thousands. We obsess over
              the details — the materials, the photography, the unboxing — so
              every order feels like a treat.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Today, Velora partners with the world's best brands to bring you a
              carefully curated selection, backed by fast shipping and support
              that actually cares.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition-all hover:gap-3"
            >
              Explore the collection <FaArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <SectionHeading
          eyebrow="What we stand for"
          title="Our Values"
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-[var(--shadow-soft)] dark:border-slate-800 dark:bg-slate-900">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-600/10 text-primary-600 dark:bg-primary-500/15">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                  {v.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {v.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}
