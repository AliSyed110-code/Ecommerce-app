import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaMagnifyingGlass,
  FaRegHeart,
  FaCartShopping,
  FaUser,
  FaBars,
  FaXmark,
  FaChevronDown,
  FaAngleRight,
} from "react-icons/fa6";
import { megaMenu, topBarLinks } from "../../data/navigation";
import { useCartCount } from "../../hooks/useCartCount";
import { useWishlistCount } from "../../hooks/useWishlist";
import { useAuthModal } from "../../hooks/useAuthModal";
import { cn } from "../../lib/cn";
import ThemeToggle from "../ui/ThemeToggle";
import Logo from "../ui/Logo";

function SearchBar({ className }: { className?: string }) {
  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      className={cn(
        "flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 transition-colors focus-within:border-primary-500 focus-within:bg-white dark:border-slate-700 dark:bg-slate-800 dark:focus-within:bg-slate-800",
        className,
      )}
    >
      <FaMagnifyingGlass className="h-4 w-4 shrink-0 text-slate-400" />
      <input
        type="search"
        placeholder="Search for products, brands and more"
        aria-label="Search products"
        className="h-11 w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
      />
    </form>
  );
}

function IconButton({
  label,
  badge,
  onClick,
  to,
  children,
}: {
  label: string;
  badge?: number;
  onClick?: () => void;
  to?: string;
  children: React.ReactNode;
}) {
  const inner = (
    <span className="relative grid h-10 w-10 place-items-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
      {children}
      {typeof badge === "number" && badge > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary-600 px-1 text-[10px] font-bold text-white">
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </span>
  );
  return to ? (
    <Link to={to} aria-label={label}>
      {inner}
    </Link>
  ) : (
    <button type="button" aria-label={label} onClick={onClick}>
      {inner}
    </button>
  );
}

export default function Header() {
  const navigate = useNavigate();
  const cartCount = useCartCount();
  const wishlistCount = useWishlistCount();
  const { open: openAuth } = useAuthModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const userId =
    typeof window !== "undefined" ? localStorage.getItem("userId") : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    localStorage.clear();
    window.dispatchEvent(new Event("cartUpdated"));
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement / top info bar */}
      <div
        className={cn(
          "overflow-hidden bg-slate-900 text-slate-200 transition-all duration-300 dark:bg-black",
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6">
          <p className="font-medium">
            ✨ Free express shipping on orders over{" "}
            <span className="font-bold text-white">$50</span>
          </p>
          <nav className="hidden items-center gap-5 sm:flex">
            {topBarLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "border-b border-slate-100 bg-white/90 backdrop-blur-xl transition-shadow dark:border-slate-800 dark:bg-slate-950/85",
          scrolled && "shadow-[var(--shadow-soft)]",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-full text-slate-700 hover:bg-slate-100 lg:hidden dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <FaBars className="h-5 w-5" />
          </button>

          {/* Logo */}
          <Link to="/" aria-label="Velora home" className="flex items-center">
            <Logo className="h-8 sm:h-9" />
          </Link>

          {/* Search (desktop) */}
          <SearchBar className="mx-2 hidden flex-1 md:flex" />

          {/* Actions */}
          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle />
            <IconButton label="Wishlist" to="/wishlist" badge={wishlistCount}>
              <FaRegHeart className="h-5 w-5" />
            </IconButton>
            <IconButton label="Cart" to="/cart" badge={cartCount}>
              <FaCartShopping className="h-5 w-5" />
            </IconButton>
            {userId ? (
              <div className="hidden items-center gap-1 sm:flex">
                <IconButton label="Account" to="#">
                  <FaUser className="h-5 w-5" />
                </IconButton>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="ml-1 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 hover:text-primary-600 dark:text-slate-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuth("login")}
                className="ml-1 hidden items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110 sm:inline-flex"
              >
                <FaUser className="h-4 w-4" />
                Login
              </button>
            )}
          </div>
        </div>

        {/* Search (mobile) */}
        <div className="px-4 pb-3 md:hidden">
          <SearchBar />
        </div>

        {/* Desktop mega-menu nav */}
        <nav
          className="relative hidden border-t border-slate-100 lg:block dark:border-slate-800"
          onMouseLeave={() => setActiveMenu(null)}
        >
          <ul className="mx-auto flex max-w-7xl items-center gap-1 px-6">
            <li>
              <Link
                to="/"
                className="inline-flex h-12 items-center px-3 text-sm font-semibold text-primary-600"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="inline-flex h-12 items-center px-3 text-sm font-semibold text-slate-700 transition-colors hover:text-primary-600 dark:text-slate-200"
              >
                Shop
              </Link>
            </li>
            {megaMenu.map((cat) => (
              <li key={cat.label} onMouseEnter={() => setActiveMenu(cat.label)}>
                <Link
                  to={cat.href}
                  className={cn(
                    "inline-flex h-12 items-center gap-1 px-3 text-sm font-semibold text-slate-700 transition-colors hover:text-primary-600 dark:text-slate-200",
                    activeMenu === cat.label && "text-primary-600",
                  )}
                >
                  {cat.label}
                  <FaChevronDown
                    className={cn(
                      "h-3 w-3 transition-transform",
                      activeMenu === cat.label && "rotate-180",
                    )}
                  />
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/about"
                className="inline-flex h-12 items-center px-3 text-sm font-semibold text-slate-700 transition-colors hover:text-primary-600 dark:text-slate-200"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="inline-flex h-12 items-center px-3 text-sm font-semibold text-slate-700 transition-colors hover:text-primary-600 dark:text-slate-200"
              >
                Contact
              </Link>
            </li>
            <li>
              <a
                href="#promos"
                className="inline-flex h-12 items-center px-3 text-sm font-semibold text-rose-500"
              >
                Sale
              </a>
            </li>
          </ul>

          {/* Mega panel */}
          <AnimatePresence>
            {activeMenu && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-x-0 top-full border-t border-slate-100 bg-white shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-950"
              >
                {megaMenu
                  .filter((c) => c.label === activeMenu)
                  .map((cat) => (
                    <div
                      key={cat.label}
                      className="mx-auto grid max-w-7xl grid-cols-4 gap-8 px-6 py-8"
                    >
                      {cat.columns.map((col) => (
                        <div key={col.heading}>
                          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-white">
                            {col.heading}
                          </h3>
                          <ul className="space-y-2">
                            {col.links.map((link) => (
                              <li key={link.label}>
                                <a
                                  href={link.href}
                                  className="text-sm text-slate-500 transition-colors hover:text-primary-600 dark:text-slate-400"
                                >
                                  {link.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {cat.featured && (
                        <a
                          href={cat.featured.href}
                          className="group relative overflow-hidden rounded-2xl"
                        >
                          <img
                            src={cat.featured.image}
                            alt={cat.featured.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-4">
                            <span className="text-sm font-bold text-white">
                              {cat.featured.title}
                            </span>
                            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary-300">
                              Shop now <FaAngleRight className="h-3 w-3" />
                            </span>
                          </div>
                        </a>
                      )}
                    </div>
                  ))}
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu
            userId={userId}
            onClose={() => setMobileOpen(false)}
            onLogout={handleLogout}
            onLogin={() => {
              setMobileOpen(false);
              openAuth("login");
            }}
          />
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileMenu({
  userId,
  onClose,
  onLogout,
  onLogin,
}: {
  userId: string | null;
  onClose: () => void;
  onLogout: () => void;
  onLogin: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
      />
      <motion.aside
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        className="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-white dark:bg-slate-950"
        role="dialog"
        aria-label="Menu"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <Logo className="h-7" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <FaXmark className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <Link
            to="/"
            onClick={onClose}
            className="block rounded-xl px-3 py-3 text-base font-semibold text-primary-600"
          >
            Home
          </Link>
          {[
            { label: "Shop", to: "/shop" },
            { label: "Wishlist", to: "/wishlist" },
            { label: "About", to: "/about" },
            { label: "Contact", to: "/contact" },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className="block rounded-xl px-3 py-3 text-base font-semibold text-slate-800 dark:text-slate-100"
            >
              {link.label}
            </Link>
          ))}
          {megaMenu.map((cat) => (
            <details key={cat.label} className="group border-b border-slate-100 dark:border-slate-800">
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-base font-semibold text-slate-800 dark:text-slate-100">
                {cat.label}
                <FaChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 px-3 pb-3">
                {cat.columns.flatMap((col) =>
                  col.links.map((link) => (
                    <a
                      key={`${col.heading}-${link.label}`}
                      href={link.href}
                      onClick={onClose}
                      className="py-1.5 text-sm text-slate-500 hover:text-primary-600 dark:text-slate-400"
                    >
                      {link.label}
                    </a>
                  )),
                )}
              </div>
            </details>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-4 dark:border-slate-800">
          {userId ? (
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full rounded-full border border-slate-200 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              Logout
            </button>
          ) : (
            <button
              type="button"
              onClick={onLogin}
              className="block w-full rounded-full bg-brand py-3 text-center text-sm font-semibold text-white"
            >
              Login / Register
            </button>
          )}
        </div>
      </motion.aside>
    </div>
  );
}
