import type { Product } from "../types/ui";
import { img } from "./images";

export const featuredProducts: Product[] = [
  {
    id: "p1",
    name: "Aero Wireless Noise-Cancelling Headphones",
    category: "Audio",
    image: img("headphones-a", 600, 600),
    hoverImage: img("headphones-b", 600, 600),
    price: 199,
    originalPrice: 299,
    rating: 4.8,
    reviews: 1284,
    badge: "Sale",
  },
  {
    id: "p2",
    name: "Pulse Smartwatch Series 7",
    category: "Watches",
    image: img("watch-a", 600, 600),
    hoverImage: img("watch-b", 600, 600),
    price: 249,
    originalPrice: 329,
    rating: 4.7,
    reviews: 932,
    badge: "Hot",
  },
  {
    id: "p3",
    name: "Vertex Running Sneakers",
    category: "Footwear",
    image: img("sneaker-a", 600, 600),
    hoverImage: img("sneaker-b", 600, 600),
    price: 129,
    rating: 4.6,
    reviews: 540,
    badge: "New",
  },
  {
    id: "p4",
    name: "Lumen Mirrorless Camera 24MP",
    category: "Electronics",
    image: img("camera-a", 600, 600),
    hoverImage: img("camera-b", 600, 600),
    price: 899,
    originalPrice: 1099,
    rating: 4.9,
    reviews: 311,
    badge: "Limited",
  },
  {
    id: "p5",
    name: "Nomad Leather Weekender Bag",
    category: "Bags",
    image: img("bag-a", 600, 600),
    hoverImage: img("bag-b", 600, 600),
    price: 159,
    originalPrice: 219,
    rating: 4.5,
    reviews: 208,
    badge: "Sale",
  },
  {
    id: "p6",
    name: "Eclipse Polarized Sunglasses",
    category: "Accessories",
    image: img("sunglasses-a", 600, 600),
    hoverImage: img("sunglasses-b", 600, 600),
    price: 89,
    rating: 4.4,
    reviews: 176,
  },
  {
    id: "p7",
    name: "Atlas Ultrabook 14” 1TB",
    category: "Electronics",
    image: img("laptop-a", 600, 600),
    hoverImage: img("laptop-b", 600, 600),
    price: 1199,
    originalPrice: 1399,
    rating: 4.8,
    reviews: 421,
    badge: "Hot",
  },
  {
    id: "p8",
    name: "Cloud Cotton Oversized Hoodie",
    category: "Men",
    image: img("hoodie-a", 600, 600),
    hoverImage: img("hoodie-b", 600, 600),
    price: 69,
    originalPrice: 99,
    rating: 4.6,
    reviews: 658,
    badge: "Sale",
  },
];

export const bestSellers: Product[] = [
  {
    id: "b1",
    name: "Orbit True Wireless Earbuds",
    category: "Audio",
    image: img("earbuds-a", 600, 600),
    hoverImage: img("earbuds-b", 600, 600),
    price: 99,
    originalPrice: 149,
    rating: 4.7,
    reviews: 2043,
    badge: "Hot",
  },
  {
    id: "b2",
    name: "Sprint Pro Mechanical Keyboard",
    category: "Electronics",
    image: img("keyboard-a", 600, 600),
    hoverImage: img("keyboard-b", 600, 600),
    price: 119,
    rating: 4.8,
    reviews: 876,
  },
  {
    id: "b3",
    name: "Bloom Floral Summer Dress",
    category: "Women",
    image: img("dress-a", 600, 600),
    hoverImage: img("dress-b", 600, 600),
    price: 79,
    originalPrice: 119,
    rating: 4.6,
    reviews: 512,
    badge: "Sale",
  },
  {
    id: "b4",
    name: "Forge Stainless Steel Watch",
    category: "Watches",
    image: img("watch-c", 600, 600),
    hoverImage: img("watch-d", 600, 600),
    price: 189,
    rating: 4.9,
    reviews: 389,
    badge: "New",
  },
  {
    id: "b5",
    name: "Trailblazer Hiking Backpack 40L",
    category: "Bags",
    image: img("backpack-a", 600, 600),
    hoverImage: img("backpack-b", 600, 600),
    price: 139,
    originalPrice: 179,
    rating: 4.7,
    reviews: 297,
    badge: "Sale",
  },
  {
    id: "b6",
    name: "Glide Skateboard Deck Pro",
    category: "Sports",
    image: img("skate-a", 600, 600),
    hoverImage: img("skate-b", 600, 600),
    price: 89,
    rating: 4.5,
    reviews: 142,
  },
  {
    id: "b7",
    name: "Halo Smart LED Desk Lamp",
    category: "Home",
    image: img("lamp-a", 600, 600),
    hoverImage: img("lamp-b", 600, 600),
    price: 49,
    originalPrice: 69,
    rating: 4.6,
    reviews: 803,
    badge: "Sale",
  },
];

/** Combined pool used by the Shop page and product lookups. */
export const allProducts: Product[] = [...featuredProducts, ...bestSellers];

/** Find a curated product by id (fallback when the API has no match). */
export const getProductById = (id: string): Product | undefined =>
  allProducts.find((p) => p.id === id);

/** Curated products in the same category, excluding the given id. */
export const getRelatedProducts = (
  product: Product,
  limit = 4,
): Product[] =>
  allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(allProducts.filter((p) => p.id !== product.id))
    .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, limit);

/** Square + portrait mix for the Pinterest-style trending masonry. */
export const trending = [
  { id: "t1", image: img("trend-1", 500, 700), title: "Street Style", tag: "Fashion" },
  { id: "t2", image: img("trend-2", 500, 500), title: "Desk Setups", tag: "Tech" },
  { id: "t3", image: img("trend-3", 500, 650), title: "Summer Edit", tag: "Women" },
  { id: "t4", image: img("trend-4", 500, 480), title: "Everyday Carry", tag: "Bags" },
  { id: "t5", image: img("trend-5", 500, 720), title: "Sneaker Heat", tag: "Footwear" },
  { id: "t6", image: img("trend-6", 500, 520), title: "Minimal Watches", tag: "Watches" },
  { id: "t7", image: img("trend-7", 500, 680), title: "Studio Sound", tag: "Audio" },
  { id: "t8", image: img("trend-8", 500, 500), title: "Golden Hour", tag: "Accessories" },
];
