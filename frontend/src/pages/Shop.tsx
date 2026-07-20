import { useMemo, useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { allProducts } from "../data/catalog";
import { useStoreProducts } from "../hooks/useStoreProducts";
import { useQuickView } from "../hooks/useQuickView";
import { addToCart } from "../lib/cart";
import ProductCard from "../components/ui/ProductCard";
import Reveal from "../components/ui/Reveal";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

export default function Shop() {
  const products = useStoreProducts(allProducts);
  const { open: openQuickView } = useQuickView();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortKey>("featured");

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(products.map((p) => p.category)))],
    [products],
  );

  const visible = useMemo(() => {
    let list = products.filter((p) =>
      p.name.toLowerCase().includes(search.trim().toLowerCase()),
    );
    if (category !== "all") list = list.filter((p) => p.category === category);
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [products, search, category, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-br from-primary-600 via-accent-600 to-primary-900 px-6 py-10 text-center text-white sm:py-14">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Shop All Products
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-primary-100 sm:text-base">
          Explore the full Velora collection — premium picks across every
          category.
        </p>
      </div>

      {/* Toolbar */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full items-center gap-2 rounded-full border border-slate-200 bg-white px-4 sm:max-w-xs dark:border-slate-700 dark:bg-slate-900">
          <FaMagnifyingGlass className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className="h-11 w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
            className="h-11 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All Categories" : c}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label="Sort products"
            className="h-11 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-400">
        {visible.length} product{visible.length !== 1 && "s"}
      </p>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {visible.map((product, i) => (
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
        <div className="grid place-items-center rounded-3xl border border-dashed border-slate-200 py-20 text-center dark:border-slate-800">
          <p className="text-slate-500">No products match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("all");
            }}
            className="mt-3 text-sm font-semibold text-primary-600 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
