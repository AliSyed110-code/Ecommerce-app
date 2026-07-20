import { Link } from "react-router";
import Logo from "../ui/Logo";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa6";

const columns = [
  {
    heading: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Careers", to: "#" },
      { label: "Press", to: "#" },
      { label: "Sustainability", to: "#" },
      { label: "Affiliates", to: "#" },
    ],
  },
  {
    heading: "Quick Links",
    links: [
      { label: "Shop All", to: "/shop" },
      { label: "Best Sellers", to: "/shop" },
      { label: "Wishlist", to: "/wishlist" },
      { label: "Today's Deals", to: "/shop" },
      { label: "Cart", to: "/cart" },
    ],
  },
  {
    heading: "Customer Support",
    links: [
      { label: "Contact Us", to: "/contact" },
      { label: "Help Center", to: "/contact" },
      { label: "Track Order", to: "#" },
      { label: "Shipping & Returns", to: "#" },
      { label: "Size Guide", to: "#" },
    ],
  },
];

const socials = [
  { label: "Facebook", icon: FaFacebookF, href: "#" },
  { label: "Instagram", icon: FaInstagram, href: "#" },
  { label: "X", icon: FaXTwitter, href: "#" },
  { label: "YouTube", icon: FaYoutube, href: "#" },
  { label: "LinkedIn", icon: FaLinkedinIn, href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand / company info */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" aria-label="Velora home" className="inline-flex">
              <Logo className="h-10" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Premium products, thoughtfully curated. Velora brings you fashion,
              tech and lifestyle essentials with an experience that feels as
              good as it looks.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-600 shadow-sm transition-colors hover:bg-primary-600 hover:text-white dark:bg-slate-900 dark:text-slate-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-white">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.to.startsWith("/") ? (
                      <Link
                        to={link.to}
                        className="text-sm text-slate-500 transition-colors hover:text-primary-600 dark:text-slate-400"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href="#"
                        className="text-sm text-slate-500 transition-colors hover:text-primary-600 dark:text-slate-400"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Velora. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary-600">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-600">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
