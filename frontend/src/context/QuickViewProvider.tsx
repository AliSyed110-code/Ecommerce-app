import { useCallback, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import {
  FaCartShopping,
  FaCheck,
  FaTruckFast,
  FaMinus,
  FaPlus,
  FaArrowRight,
} from "react-icons/fa6";
import type { Product } from "../types/ui";
import { addToCart } from "../lib/cart";
import Modal from "../components/ui/Modal";
import Rating from "../components/ui/Rating";
import Badge from "../components/ui/Badge";
import { QuickViewContext } from "./quickview-context";

export function QuickViewProvider({ children }: { children: ReactNode }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);
  const open = useCallback((p: Product) => {
    setProduct(p);
    setQty(1);
  }, []);
  const close = useCallback(() => setProduct(null), []);
  const value = useMemo(() => ({ open }), [open]);

  const discount = product?.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <QuickViewContext.Provider value={value}>
      {children}
      <Modal
        open={!!product}
        onClose={close}
        label="Product quick view"
        className="max-w-3xl"
      >
        {product && (
          <div className="grid gap-0 md:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-square bg-slate-100 dark:bg-slate-800">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover md:rounded-l-3xl"
              />
              <div className="absolute left-4 top-4 flex flex-col gap-1.5">
                {product.badge && <Badge label={product.badge} />}
                {discount > 0 && (
                  <span className="rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                    -{discount}%
                  </span>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">
                {product.category}
              </span>
              <h2 className="mt-1 pr-8 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                {product.name}
              </h2>
              <div className="mt-3">
                <Rating value={product.rating} reviews={product.reviews} size="md" />
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-base font-medium text-slate-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Premium {product.category.toLowerCase()} crafted for everyday
                excellence. Thoughtful materials, refined details and a finish
                built to last — a true Velora pick.
              </p>

              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <FaCheck className="h-4 w-4 text-emerald-500" /> In stock &
                  ready to ship
                </li>
                <li className="flex items-center gap-2">
                  <FaTruckFast className="h-4 w-4 text-primary-600" /> Free
                  express delivery over $50
                </li>
              </ul>

              {/* Quantity + add to cart */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex items-center rounded-full border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-11 w-11 place-items-center rounded-l-full text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <FaMinus className="h-3 w-3" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-slate-900 dark:text-white">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    className="grid h-11 w-11 place-items-center rounded-r-full text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <FaPlus className="h-3 w-3" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product.id, product.name, qty);
                    close();
                  }}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110"
                >
                  <FaCartShopping className="h-4 w-4" />
                  Add to Cart
                </button>
              </div>

              <Link
                to={`/products/${product.id}`}
                onClick={close}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-all hover:gap-2.5 dark:text-primary-400"
              >
                View full details <FaArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </QuickViewContext.Provider>
  );
}
