import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { FaPaperPlane, FaEnvelope } from "react-icons/fa6";
import Section from "../ui/Section";
import { showToast } from "../../lib/toast";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    showToast("You're subscribed! Welcome to Velora.", "success");
    setEmail("");
  };

  return (
    <Section>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-accent-600 to-primary-900 px-6 py-12 text-center shadow-[var(--shadow-card)] sm:px-12 sm:py-16"
      >
        {/* decorative blobs */}
        <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -right-8 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

        <div className="relative mx-auto max-w-xl">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur">
            <FaEnvelope className="h-6 w-6" />
          </span>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl text-balance">
            Get 10% Off Your First Order
          </h2>
          <p className="mt-3 text-sm text-primary-100 sm:text-base">
            Join our newsletter for exclusive drops, early access and members-only
            deals. No spam, unsubscribe anytime.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="h-12 flex-1 rounded-full bg-white px-5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-slate-900 px-6 text-sm font-bold text-white transition-transform hover:scale-105"
            >
              Subscribe
              <FaPaperPlane className="h-4 w-4" />
            </button>
          </form>
        </div>
      </motion.div>
    </Section>
  );
}
