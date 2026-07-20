import { Link } from "react-router";
import { FaRegHeart } from "react-icons/fa6";
import { useWishlist } from "../hooks/useWishlist";
import { useQuickView } from "../hooks/useQuickView";
import { addToCart } from "../lib/cart";
import ProductCard from "../components/ui/ProductCard";
import Reveal from "../components/ui/Reveal";

export default function Wishlist() {
  const items = useWishlist();
  const { open: openQuickView } = useQuickView();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        My Wishlist
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        {items.length} item{items.length !== 1 && "s"} saved
      </p>

      {items.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {items.map((product, i) => (
            <Reveal key={product.id} delay={(i % 4) * 0.05}>
              <ProductCard
                product={product}
                onAddToCart={(p) => addToCart(p.id, p.name)}
                onQuickView={openQuickView}
              />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-10 grid place-items-center rounded-3xl border border-dashed border-slate-200 py-20 text-center dark:border-slate-800">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-rose-50 text-rose-400 dark:bg-rose-500/10">
            <FaRegHeart className="h-7 w-7" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            Your wishlist is empty
          </h2>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Tap the heart on any product to save it here for later.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-[var(--shadow-glow)]"
          >
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
