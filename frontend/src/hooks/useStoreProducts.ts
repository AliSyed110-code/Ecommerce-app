import { useEffect, useState } from "react";
import api from "../api/axios";
import { img } from "../data/images";
import type { Product } from "../types/ui";

type ApiProduct = {
  _id: string;
  name: string;
  price: number;
  category?: string;
  imageUrl?: string;
  inStock?: number;
};

function mapApiProduct(p: ApiProduct): Product {
  return {
    id: p._id,
    name: p.name,
    category: p.category || "General",
    image: p.imageUrl || img(p._id),
    price: p.price,
    rating: 4.5,
    reviews: 0,
  };
}

/**
 * Returns real products from the backend when available, otherwise the
 * provided curated fallback (so the homepage looks complete on an empty DB).
 */
export function useStoreProducts(fallback: Product[], limit?: number): Product[] {
  const [products, setProducts] = useState<Product[]>(fallback);

  useEffect(() => {
    let active = true;
    api
      .get<ApiProduct[]>("/products")
      .then((res) => {
        if (!active) return;
        const data = res.data;
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map(mapApiProduct);
          setProducts(limit ? mapped.slice(0, limit) : mapped);
        }
      })
      .catch(() => {
        /* keep fallback */
      });
    return () => {
      active = false;
    };
    // fallback is a stable module-level array; intentionally not a dep
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return products;
}
