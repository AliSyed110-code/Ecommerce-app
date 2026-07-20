import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaRegHeart, FaHeart, FaEye, FaCartShopping } from "react-icons/fa6";
import type { Product } from "../../types/ui";
import { cn } from "../../lib/cn";
import { isWishlisted, toggleWishlist } from "../../lib/wishlist";
import Badge from "./Badge";
import Rating from "./Rating";

type ProductCardProps = {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  className?: string;
};

export default function ProductCard({
  product,
  onAddToCart,
  onQuickView,
  className,
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(() => isWishlisted(product.id));

  useEffect(() => {
    const sync = () => setWishlisted(isWishlisted(product.id));
    window.addEventListener("wishlistUpdated", sync);
    return () => window.removeEventListener("wishlistUpdated", sync);
  }, [product.id]);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900",
        className,
      )}
    >
      {/* Media */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105",
            product.hoverImage && "group-hover:opacity-0",
          )}
        />
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        )}

        {/* Click-through to product details */}
        <Link
          to={`/products/${product.id}`}
          aria-label={product.name}
          className="absolute inset-0 z-[1]"
        />

        {/* Top badges */}
        <div className="absolute left-3 top-3 z-[2] flex flex-col gap-1.5">
          {product.badge && <Badge label={product.badge} />}
          {discount > 0 && (
            <span className="rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => setWishlisted(toggleWishlist(product))}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className="absolute right-3 top-3 z-[2] grid h-9 w-9 place-items-center rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur transition-all hover:scale-110 hover:text-rose-500 dark:bg-slate-800/90 dark:text-slate-200"
        >
          {wishlisted ? (
            <FaHeart className="h-4 w-4 text-rose-500" />
          ) : (
            <FaRegHeart className="h-4 w-4" />
          )}
        </button>

        {/* Hover action bar */}
        <div className="absolute inset-x-0 bottom-0 z-[2] flex translate-y-full gap-2 p-3 transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
          <button
            type="button"
            onClick={() => onAddToCart?.(product)}
            className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-white shadow-md transition-all hover:brightness-110"
          >
            <FaCartShopping className="h-4 w-4" />
            Add to Cart
          </button>
          <button
            type="button"
            onClick={() => onQuickView?.(product)}
            aria-label={`Quick view ${product.name}`}
            className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-700 shadow-md transition-colors hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200"
          >
            <FaEye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-primary-600 dark:text-primary-400">
          {product.category}
        </span>
        <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-slate-900 dark:text-white">
          <Link
            to={`/products/${product.id}`}
            className="transition-colors hover:text-primary-600"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-2">
          <Rating value={product.rating} reviews={product.reviews} />
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-extrabold text-slate-900 dark:text-white">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm font-medium text-slate-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
