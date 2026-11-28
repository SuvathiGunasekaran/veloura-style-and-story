import silkDressImg from "@/assets/prod-silk-dress.jpg";
import laceBlouseImg from "@/assets/prod-lace-blouse.jpg";
import pleatedSkirtImg from "@/assets/prod-pleated-skirt.jpg";
import leatherToteImg from "@/assets/prod-leather-tote.jpg";
import kittenHeelsImg from "@/assets/prod-kitten-heels.jpg";
import pearlEarringsImg from "@/assets/prod-pearl-earrings.jpg";
import roseDressImg from "@/assets/prod-rose-dress.jpg";
import cashmereCardiganImg from "@/assets/prod-cashmere-cardigan.jpg";

export type CategoryName =
  | "Dresses"
  | "Tops"
  | "Bottoms"
  | "Bags"
  | "Footwear"
  | "Accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryName;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  fabric: string;
  sizes: string[];
  trending?: boolean;
  newArrival?: boolean;
}

export const CATEGORIES: { name: CategoryName; image: string; subtitle: string }[] = [
  { name: "Dresses", image: silkDressImg, subtitle: "Silk slips & midi silhouettes" },
  { name: "Tops", image: laceBlouseImg, subtitle: "Organza blouses & fine knits" },
  { name: "Bottoms", image: pleatedSkirtImg, subtitle: "Tailored drape & pleated satin" },
  { name: "Bags", image: leatherToteImg, subtitle: "Structured calfskin & clutches" },
  { name: "Footwear", image: kittenHeelsImg, subtitle: "Satin slingbacks & flats" },
  { name: "Accessories", image: pearlEarringsImg, subtitle: "Baroque pearls & brushed gold" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "camille-blush-silk-slip-dress",
    name: "Camille Blush Silk Slip Dress",
    category: "Dresses",
    price: 188,
    originalPrice: 235,
    image: silkDressImg,
    description:
      "Bias-cut from lustrous 100% mulberry silk in soft petal blush, featuring a fluid cowl neckline and delicate adjustable straps.",
    fabric: "100% Mulberry Silk · Dry clean only",
    sizes: ["XS", "S", "M", "L"],
    trending: true,
  },
  {
    id: "p2",
    slug: "colette-organza-puff-blouse",
    name: "Colette Organza Puff Blouse",
    category: "Tops",
    price: 124,
    originalPrice: 155,
    image: laceBlouseImg,
    description:
      "Airy warm ivory silk-organza blouse finished with sculpted puff sleeves, a mandarin collar, and freshwater pearl buttons.",
    fabric: "Silk-Cotton Organza · Hand wash cold",
    sizes: ["XS", "S", "M", "L"],
    trending: true,
  },
  {
    id: "p3",
    slug: "celine-pleated-satin-trousers",
    name: "Celine Pleated Satin Trousers",
    category: "Bottoms",
    price: 148,
    image: pleatedSkirtImg,
    description:
      "High-waisted wide-leg trousers in dusty rose liquid satin with deep front pleats that sway effortlessly with every step.",
    fabric: "Heavyweight Matte Satin · Gentle wash",
    sizes: ["XS", "S", "M", "L"],
    trending: true,
    newArrival: true,
  },
  {
    id: "p4",
    slug: "margaux-beige-leather-top-handle",
    name: "Margaux Structured Leather Bag",
    category: "Bags",
    price: 265,
    originalPrice: 310,
    image: leatherToteImg,
    description:
      "Handcrafted in supple soft-beige calfskin with a minimalist brushed-gold clasp and removable crossbody strap.",
    fabric: "Full-Grain Italian Calfskin · Suede lining",
    sizes: ["One Size"],
    trending: true,
  },
  {
    id: "p5",
    slug: "amelie-blush-satin-slingbacks",
    name: "Amelie Blush Satin Slingbacks",
    category: "Footwear",
    price: 172,
    image: kittenHeelsImg,
    description:
      "Pointed-toe kitten heels wrapped in luminous blush duchesse satin with a dainty hand-tied bow and cushioned leather sole.",
    fabric: "Duchesse Satin · 45mm kitten heel",
    sizes: ["36", "37", "38", "39", "40"],
    newArrival: true,
  },
  {
    id: "p6",
    slug: "odette-baroque-pearl-drops",
    name: "Odette Baroque Pearl Drops",
    category: "Accessories",
    price: 78,
    originalPrice: 95,
    image: pearlEarringsImg,
    description:
      "Organic freshwater baroque pearls suspended from 18k gold-vermeil brushed huggie hoops for understated luminous elegance.",
    fabric: "18k Gold Vermeil · Freshwater Baroque Pearls",
    sizes: ["One Size"],
    newArrival: true,
  },
  {
    id: "p7",
    slug: "elodie-dusty-rose-wrap-dress",
    name: "Elodie Dusty Rose Wrap Dress",
    category: "Dresses",
    price: 196,
    image: roseDressImg,
    description:
      "Romantic draped wrap midi dress in muted dusty rose linen-silk, tailored to cinch softly at the waist.",
    fabric: "60% Silk, 40% Linen · Delicate wash",
    sizes: ["XS", "S", "M", "L"],
    newArrival: true,
  },
  {
    id: "p8",
    slug: "noemie-cashmere-pearl-cardigan",
    name: "Noemie Cashmere Pearl Cardigan",
    category: "Tops",
    price: 164,
    originalPrice: 198,
    image: cashmereCardiganImg,
    description:
      "Feather-soft cropped Mongolian cashmere cardigan in warm oatmeal beige, adorned with iridescent mother-of-pearl buttons.",
    fabric: "100% Grade-A Mongolian Cashmere",
    sizes: ["XS", "S", "M", "L"],
    newArrival: true,
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Clara Beaumont",
    location: "Paris, France",
    quote:
      "The Camille slip dress drapes like a dream. The silk feels heirloom-quality and arrived wrapped in blush tissue like a gift.",
  },
  {
    id: "t2",
    name: "Hannah Lindqvist",
    location: "Stockholm, Sweden",
    quote:
      "Every piece from Veloura feels thoughtfully tailored. My Margaux bag and Amelie heels have become my signature weekend pairing.",
  },
  {
    id: "t3",
    name: "Sofia Castellano",
    location: "Milan, Italy",
    quote:
      "Finally a boutique with a soft, romantic palette that never compromises on fabric weight or finish. Truly timeless pieces.",
  },
];

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPrice || product.originalPrice <= product.price) return null;
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}