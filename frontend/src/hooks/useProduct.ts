import { useEffect, useState } from "react";
import api from "../api/axios";
import { img } from "../data/images";
import { getProductById, getRelatedProducts } from "../data/catalog";
import type { Product } from "../types/ui";

type ApiProduct = {
  _id: string;
  name: string;
  description?: string;
  price: number;
  category?: string;
  imageUrl?: string;
  inStock?: number;
};

const mapApiProduct = (p: ApiProduct): Product => ({
  id: p._id,
  name: p.name,
  category: p.category || "General",
  image: p.imageUrl || img(p._id),
  price: p.price,
  rating: 4.5,
  reviews: 0,
});

type UseProductResult = {
  product: Product | null;
  related: Product[];
  loading: boolean;
  notFound: boolean;
};

/**
 * Resolve a single product by id: prefer the live API, fall back to the
 * curated catalog so detail pages still render on an empty DB.
 */
export function useProduct(id: string | undefined): UseProductResult {
  const [product, setProduct] = useState<Product | null>(
    id ? getProductById(id) ?? null : null,
  );
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    let active = true;
    const fallback = getProductById(id) ?? null;

    api
      .get<ApiProduct[]>("/products")
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res.data) ? res.data : [];
        const match = list.find((p) => p._id === id);
        const resolved = match ? mapApiProduct(match) : fallback;
        setProduct(resolved);
        if (resolved) {
          const apiRelated = list
            .filter((p) => p._id !== id)
            .slice(0, 4)
            .map(mapApiProduct);
          setRelated(
            apiRelated.length ? apiRelated : getRelatedProducts(resolved),
          );
        }
      })
      .catch(() => {
        if (!active) return;
        setProduct(fallback);
        if (fallback) setRelated(getRelatedProducts(fallback));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  return {
    product,
    related,
    loading,
    notFound: !loading && !product,
  };
}
