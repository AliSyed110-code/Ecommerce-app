import { useState } from "react";
import type { FormEvent } from "react";
import {
  FaLocationDot,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa6";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import { showToast } from "../lib/toast";

const info = [
  { icon: FaLocationDot, label: "Address", value: "21 Market Street, Suite 400, San Francisco, CA" },
  { icon: FaPhone, label: "Phone", value: "+1 (555) 012-3456" },
  { icon: FaEnvelope, label: "Email", value: "support@velora.shop" },
  { icon: FaClock, label: "Hours", value: "Mon–Sat, 9:00 AM – 7:00 PM" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    showToast("Thanks! We'll get back to you shortly.", "success");
    setForm({ name: "", email: "", message: "" });
  };

  const field =
    "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";

  return (
    <Section>
      <SectionHeading
        eyebrow="Get in touch"
        title="We'd Love to Hear From You"
        subtitle="Questions, feedback or just saying hi — our team is here to help."
        align="center"
      />

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Info */}
        <div className="grid gap-4 lg:col-span-2">
          {info.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-[var(--shadow-soft)] dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-600/10 text-primary-600 dark:bg-primary-500/15">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.label}
                </div>
                <div className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:col-span-3 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                Name
              </label>
              <input
                id="c-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                Email
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={field}
              />
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor="c-msg" className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Message
            </label>
            <textarea
              id="c-msg"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="How can we help?"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <button
            type="submit"
            className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-8 text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110"
          >
            Send Message <FaPaperPlane className="h-4 w-4" />
          </button>
        </form>
      </div>
    </Section>
  );
}
