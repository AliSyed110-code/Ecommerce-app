import type { NavCategory } from "../types/ui";
import { img } from "./images";

export const megaMenu: NavCategory[] = [
  {
    label: "Men",
    href: "/category/men",
    columns: [
      {
        heading: "Clothing",
        links: [
          { label: "T-Shirts", href: "#" },
          { label: "Shirts", href: "#" },
          { label: "Jackets", href: "#" },
          { label: "Jeans", href: "#" },
        ],
      },
      {
        heading: "Footwear",
        links: [
          { label: "Sneakers", href: "#" },
          { label: "Formal Shoes", href: "#" },
          { label: "Loafers", href: "#" },
          { label: "Sandals", href: "#" },
        ],
      },
      {
        heading: "Accessories",
        links: [
          { label: "Watches", href: "#" },
          { label: "Belts", href: "#" },
          { label: "Wallets", href: "#" },
          { label: "Sunglasses", href: "#" },
        ],
      },
    ],
    featured: {
      title: "New Season Drops",
      image: img("men-featured", 320, 400),
      href: "#",
    },
  },
  {
    label: "Women",
    href: "/category/women",
    columns: [
      {
        heading: "Clothing",
        links: [
          { label: "Dresses", href: "#" },
          { label: "Tops", href: "#" },
          { label: "Ethnic Wear", href: "#" },
          { label: "Activewear", href: "#" },
        ],
      },
      {
        heading: "Bags",
        links: [
          { label: "Handbags", href: "#" },
          { label: "Totes", href: "#" },
          { label: "Backpacks", href: "#" },
          { label: "Clutches", href: "#" },
        ],
      },
      {
        heading: "Beauty",
        links: [
          { label: "Makeup", href: "#" },
          { label: "Skincare", href: "#" },
          { label: "Fragrance", href: "#" },
          { label: "Haircare", href: "#" },
        ],
      },
    ],
    featured: {
      title: "Trending in Women",
      image: img("women-featured", 320, 400),
      href: "#",
    },
  },
  {
    label: "Electronics",
    href: "/category/electronics",
    columns: [
      {
        heading: "Mobiles & Tablets",
        links: [
          { label: "Smartphones", href: "#" },
          { label: "Tablets", href: "#" },
          { label: "Smartwatches", href: "#" },
          { label: "Accessories", href: "#" },
        ],
      },
      {
        heading: "Computers",
        links: [
          { label: "Laptops", href: "#" },
          { label: "Monitors", href: "#" },
          { label: "Keyboards", href: "#" },
          { label: "Storage", href: "#" },
        ],
      },
      {
        heading: "Audio",
        links: [
          { label: "Headphones", href: "#" },
          { label: "Earbuds", href: "#" },
          { label: "Speakers", href: "#" },
          { label: "Soundbars", href: "#" },
        ],
      },
    ],
    featured: {
      title: "Latest Gadgets",
      image: img("tech-featured", 320, 400),
      href: "#",
    },
  },
  {
    label: "Accessories",
    href: "/category/accessories",
    columns: [
      {
        heading: "Watches",
        links: [
          { label: "Analog", href: "#" },
          { label: "Smart", href: "#" },
          { label: "Luxury", href: "#" },
          { label: "Sports", href: "#" },
        ],
      },
      {
        heading: "Eyewear",
        links: [
          { label: "Sunglasses", href: "#" },
          { label: "Eyeglasses", href: "#" },
          { label: "Blue Light", href: "#" },
          { label: "Cases", href: "#" },
        ],
      },
    ],
  },
];

export const topBarLinks = [
  { label: "Track Order", href: "#" },
  { label: "Store Locator", href: "#" },
  { label: "Help", href: "#" },
];
