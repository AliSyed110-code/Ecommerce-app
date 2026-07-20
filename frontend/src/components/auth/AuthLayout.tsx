import type { ReactNode } from "react";
import { Link } from "react-router";
import { FaTruckFast, FaShieldHalved, FaTag } from "react-icons/fa6";
import Logo from "../ui/Logo";

const perks = [
  { icon: FaTruckFast, text: "Free express shipping over $50" },
  { icon: FaShieldHalved, text: "Secure, encrypted checkout" },
  { icon: FaTag, text: "Members-only deals & early access" },
];

/** Split-screen shell for auth pages: branded gradient panel + form area. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-primary-600 via-accent-600 to-primary-900 p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <Link to="/" className="relative inline-flex">
          <Logo
            invertOnDark={false}
            className="h-9 [filter:brightness(0)_invert(1)]"
          />
        </Link>

        <div className="relative">
          <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-balance">
            Premium shopping, beautifully simple.
          </h2>
          <p className="mt-3 max-w-sm text-sm text-primary-100">
            Join thousands of shoppers who trust Velora for curated, premium
            products delivered fast.
          </p>
          <ul className="mt-8 space-y-3">
            {perks.map((perk) => (
              <li key={perk.text} className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15 backdrop-blur">
                  <perk.icon className="h-4 w-4" />
                </span>
                <span className="text-sm text-primary-50">{perk.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-primary-200">
          © {new Date().getFullYear()} Velora. All rights reserved.
        </p>
      </div>

      {/* Form area */}
      <div className="flex items-center justify-center bg-white px-6 py-12 sm:px-10 dark:bg-slate-950">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
