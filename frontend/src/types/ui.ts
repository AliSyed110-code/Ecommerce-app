/** Presentation types for the marketing/storefront UI. */

export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  /** Secondary image revealed on hover. */
  hoverImage?: string;
  price: number;
  /** Original price before discount (optional). */
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: "New" | "Sale" | "Hot" | "Limited";
};

export type Category = {
  id: string;
  name: string;
  /** react-icons component reference. */
  icon: React.ComponentType<{ className?: string }>;
  count: number;
  href: string;
};

export type PromoTile = {
  id: string;
  title: string;
  subtitle: string;
  discount: string;
  image: string;
  href: string;
  /** Tailwind col/row span classes for the masonry/promo grid. */
  span?: string;
};

export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  image: string;
  align?: "left" | "center";
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
};

export type Brand = {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type NavCategory = {
  label: string;
  href: string;
  columns: { heading: string; links: { label: string; href: string }[] }[];
  featured?: { title: string; image: string; href: string };
};

export type Theme = "light" | "dark";
