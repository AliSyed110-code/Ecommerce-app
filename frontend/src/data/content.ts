import {
  FaShirt,
  FaBagShopping,
  FaLaptop,
  FaClock,
  FaShoePrints,
  FaGem,
  FaHeadphones,
  FaGlasses,
  FaTruckFast,
  FaShieldHalved,
  FaRotateLeft,
  FaHeadset,
} from "react-icons/fa6";
import {
  SiApple,
  SiSamsung,
  SiSony,
  SiNike,
  SiAdidas,
  SiPuma,
  SiBose,
  SiZara,
} from "react-icons/si";
import type {
  Brand,
  Category,
  HeroSlide,
  PromoTile,
  Testimonial,
} from "../types/ui";
import { img } from "./images";

export const heroSlides: HeroSlide[] = [
  {
    id: "h1",
    eyebrow: "New Season 2026",
    title: "Elevate Your Everyday Essentials",
    description:
      "Discover curated premium picks across fashion, tech and lifestyle — designed to move with you.",
    cta: "Shop the Collection",
    href: "#featured",
    image: img("hero-1", 1600, 900),
    align: "left",
  },
  {
    id: "h2",
    eyebrow: "Limited Drop",
    title: "Sound Without Limits",
    description:
      "Studio-grade audio engineered for clarity. Save up to 40% on best-selling headphones & earbuds.",
    cta: "Explore Audio",
    href: "#best-sellers",
    image: img("hero-2", 1600, 900),
    align: "left",
  },
  {
    id: "h3",
    eyebrow: "Mega Sale",
    title: "Up to 60% Off Premium Fashion",
    description:
      "Refresh your wardrobe with this season's most-wanted styles — for a limited time only.",
    cta: "Grab the Deals",
    href: "#promos",
    image: img("hero-3", 1600, 900),
    align: "center",
  },
];

export const features = [
  {
    id: "f1",
    icon: FaTruckFast,
    title: "Free Shipping",
    description: "On all orders over $50, delivered fast & tracked.",
  },
  {
    id: "f2",
    icon: FaShieldHalved,
    title: "Secure Payment",
    description: "256-bit encrypted checkout you can trust.",
  },
  {
    id: "f3",
    icon: FaRotateLeft,
    title: "Easy Returns",
    description: "30-day hassle-free returns, no questions asked.",
  },
  {
    id: "f4",
    icon: FaHeadset,
    title: "24/7 Support",
    description: "Real humans ready to help, any time of day.",
  },
];

export const categories: Category[] = [
  { id: "c1", name: "Men's Fashion", icon: FaShirt, count: 1240, href: "#" },
  { id: "c2", name: "Women's Fashion", icon: FaGem, count: 1860, href: "#" },
  { id: "c3", name: "Watches", icon: FaClock, count: 420, href: "#" },
  { id: "c4", name: "Bags", icon: FaBagShopping, count: 680, href: "#" },
  { id: "c5", name: "Footwear", icon: FaShoePrints, count: 920, href: "#" },
  { id: "c6", name: "Electronics", icon: FaLaptop, count: 1530, href: "#" },
  { id: "c7", name: "Audio", icon: FaHeadphones, count: 380, href: "#" },
  { id: "c8", name: "Accessories", icon: FaGlasses, count: 740, href: "#" },
];

export const promoTiles: PromoTile[] = [
  {
    id: "pr1",
    title: "Men's Fashion",
    subtitle: "Sharp looks for every occasion",
    discount: "Up to 40% Off",
    image: img("promo-men", 800, 1000),
    href: "#",
    span: "md:row-span-2",
  },
  {
    id: "pr2",
    title: "Women's Fashion",
    subtitle: "Trending styles this season",
    discount: "Up to 50% Off",
    image: img("promo-women", 800, 500),
    href: "#",
  },
  {
    id: "pr3",
    title: "Watches",
    subtitle: "Timeless precision",
    discount: "From $99",
    image: img("promo-watch", 800, 500),
    href: "#",
  },
  {
    id: "pr4",
    title: "Bags",
    subtitle: "Carry it in style",
    discount: "Up to 35% Off",
    image: img("promo-bag", 800, 500),
    href: "#",
  },
  {
    id: "pr5",
    title: "Footwear",
    subtitle: "Step up your game",
    discount: "Buy 1 Get 1",
    image: img("promo-shoe", 800, 500),
    href: "#",
    span: "md:col-span-2",
  },
  {
    id: "pr6",
    title: "Accessories",
    subtitle: "The finishing touch",
    discount: "Up to 30% Off",
    image: img("promo-acc", 800, 500),
    href: "#",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "tm1",
    name: "Sofia Martinez",
    role: "Verified Buyer",
    avatar: img("avatar-1", 120, 120),
    rating: 5,
    quote:
      "The quality blew me away. Delivery was lightning fast and the packaging felt genuinely premium. Easily my favourite store now.",
  },
  {
    id: "tm2",
    name: "James Carter",
    role: "Verified Buyer",
    avatar: img("avatar-2", 120, 120),
    rating: 5,
    quote:
      "Checkout was seamless and the returns process is the easiest I've used. Customer support actually responded within minutes.",
  },
  {
    id: "tm3",
    name: "Aisha Khan",
    role: "Verified Buyer",
    avatar: img("avatar-3", 120, 120),
    rating: 4,
    quote:
      "Beautiful product range and a gorgeous website. I found exactly what I wanted in seconds. Highly recommend to friends.",
  },
  {
    id: "tm4",
    name: "Liam O'Brien",
    role: "Verified Buyer",
    avatar: img("avatar-4", 120, 120),
    rating: 5,
    quote:
      "Premium feel from browse to unboxing. The product photos matched reality perfectly — no surprises, just great gear.",
  },
];

export const brands: Brand[] = [
  { id: "br1", name: "Apple", icon: SiApple },
  { id: "br2", name: "Samsung", icon: SiSamsung },
  { id: "br3", name: "Sony", icon: SiSony },
  { id: "br4", name: "Nike", icon: SiNike },
  { id: "br5", name: "Adidas", icon: SiAdidas },
  { id: "br6", name: "Puma", icon: SiPuma },
  { id: "br7", name: "Bose", icon: SiBose },
  { id: "br8", name: "Zara", icon: SiZara },
];
