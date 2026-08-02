import { ProductItem } from "@/types/product";

export const products: ProductItem[] = [
  {
    id: "itm_01",
    sku: "TSH-BLK-001",
    name: "Classic Crew Neck Tee",
    slug: "classic-crew-neck-tee",
    category: "shirts and tops",

    price: 18000,
    percentageDiscount: 0,

    shortDescription:
      "A premium everyday crew neck tee crafted from soft combed cotton with a modern tailored fit.",
    longDescription:
      "Designed for everyday comfort, the Classic Crew Neck Tee is made from premium combed cotton for a soft feel and lasting durability. It features a clean crew neckline, reinforced stitching, and a modern fit that pairs effortlessly with jeans, chinos, or shorts.",

    featuredImage: "/images/products/shirt1.jpeg",

    images: [
      { id: "img1", url: "/images/products/shirt1.jpeg", alt: "Front View" },
      { id: "img2", url: "/images/products/shirt1b.jpg", alt: "Back View" },
      { id: "img3", url: "/images/products/shirt1c.jpg", alt: "Model Wearing Tee" },
    ],

    colors: [
      { id: "black", name: "Black", label: "black", hex: "#111111" },
      { id: "white", name: "White", label: "white", hex: "#FFFFFF" },
      { id: "olive", name: "Olive", label: "olive", hex: "#697348" },
      { id: "brown", name: "Brown", label: "brown", hex: "#7A5737" },
    ],

    sizes: [
      { id: "s", name: "small", label: "S" },
      { id: "m", name: "medium", label: "M" },
      { id: "l", name: "large", label: "L" },
      { id: "xl", name: "extra-large", label: "XL" },
      { id: "xxl", name: "2x-large", label: "XXL" },
      { id: "3xl", name: "3x-large", label: "3XL" },
    ],

    inStock: true,
    isActive: true,

    createdAt: "2026-07-14T12:00:00Z",
    updatedAt: "2026-07-14T12:00:00Z",
  },

  {
    id: "itm_02",
    sku: "POL-NVY-002",
    name: "Essential Piqué Polo",
    slug: "essential-pique-polo",
    category: "shirts and tops",

    price: 24000,
    percentageDiscount: 14,

    shortDescription:
      "A breathable cotton piqué polo with a structured collar for smart casual occasions.",
    longDescription:
      "Made from premium piqué cotton, this polo delivers superior comfort with a refined finish. Ideal for workdays, golf outings, or weekend wear.",

    featuredImage: "/images/products/shirt2.jpg",

    images: [
      { id: "img1", url: "/images/products/shirt2.jpg", alt: "Front View" },
      { id: "img2", url: "/images/products/shirt2b.jpg", alt: "Back View" },
      { id: "img3", url: "/images/products/shirt2c.jpg", alt: "Lifestyle View" },
    ],

    colors: [
      { id: "navy", name: "Navy", label: "navy", hex: "#1E3A5F" },
      { id: "white", name: "White", label: "white", hex: "#FFFFFF" },
      { id: "red", name: "Red", label: "red", hex: "#C0392B" },
    ],

    sizes: [
      { id: "s", name: "small", label: "S" },
      { id: "m", name: "medium", label: "M" },
      { id: "l", name: "large", label: "L" },
      { id: "xl", name: "extra-large", label: "XL" },
      { id: "xxl", name: "2x-large", label: "XXL" },
    ],

    inStock: true,
    isActive: true,

    createdAt: "2026-07-15T08:30:00Z",
    updatedAt: "2026-07-15T08:30:00Z",
  },

  {
    id: "itm_03",
    sku: "JKT-BEI-003",
    name: "Lightweight Utility Jacket",
    slug: "lightweight-utility-jacket",
    category: "jackets and coats",

    price: 52000,
    percentageDiscount: 20,

    shortDescription:
      "A lightweight utility jacket designed for year-round layering.",
    longDescription:
      "Featuring multiple utility pockets, adjustable cuffs, and a water-resistant finish, this jacket combines functionality with timeless style.",

    featuredImage: "/images/products/shirt3.jpg",

    images: [
      { id: "img1", url: "/images/products/shirt3.jpg", alt: "Front View" },
      { id: "img2", url: "/images/products/shirt3b.jpg", alt: "Rear View" },
      { id: "img3", url: "/images/products/shirt3c.jpg", alt: "Lifestyle View" },
    ],

    colors: [
      { id: "beige", name: "Beige", label: "beige", hex: "#C8B89B" },
      { id: "olive", name: "Olive", label: "olive", hex: "#556B2F" },
      { id: "black", name: "Black", label: "black", hex: "#111111" },
    ],

    sizes: [
      { id: "m", name: "medium", label: "M" },
      { id: "l", name: "large", label: "L" },
      { id: "xl", name: "extra-large", label: "XL" },
      { id: "xxl", name: "2x-large", label: "XXL" },
    ],

    inStock: true,
    isActive: true,

    createdAt: "2026-07-16T09:15:00Z",
    updatedAt: "2026-07-16T09:15:00Z",
  },

  {
    id: "itm_04",
    sku: "DEN-IND-004",
    name: "Slim Fit Denim Jeans",
    slug: "slim-fit-denim-jeans",
    category: "pants",

    price: 32000,
    percentageDiscount: 16,

    shortDescription:
      "Stretch denim jeans with a slim silhouette for everyday versatility.",
    longDescription:
      "Crafted from premium stretch denim, these jeans offer exceptional comfort without sacrificing style. Perfect for casual and smart casual outfits.",

    featuredImage: "/images/products/shirt4.jpg",

    images: [
      { id: "img1", url: "/images/products/shirt4.jpg", alt: "Front View" },
      { id: "img2", url: "/images/products/shirt4b.jpg", alt: "Rear View" },
      { id: "img3", url: "/images/products/shirt4c.jpg", alt: "Model View" },
    ],

    colors: [
      { id: "indigo", name: "Indigo", label: "indigo", hex: "#26466D" },
      { id: "black", name: "Black", label: "black", hex: "#111111" },
    ],

    sizes: [
      { id: "30", name: "30", label: "30" },
      { id: "32", name: "32", label: "32" },
      { id: "34", name: "34", label: "34" },
      { id: "36", name: "36", label: "36" },
      { id: "38", name: "38", label: "38" },
    ],

    inStock: true,
    isActive: true,

    createdAt: "2026-07-17T10:45:00Z",
    updatedAt: "2026-07-17T10:45:00Z",
  },

  {
    id: "itm_05",
    sku: "SNK-WHT-005",
    name: "Heritage Leather Sneakers",
    slug: "heritage-leather-sneakers",
    category: "sneakers",

    price: 48000,
    percentageDiscount: 0,

    shortDescription:
      "Minimal leather sneakers built for comfort and everyday wear.",
    longDescription:
      "Premium full-grain leather upper with cushioned insoles and durable rubber outsoles. A timeless sneaker that transitions effortlessly from casual to smart casual looks.",

    featuredImage: "/images/products/shirt5.jpg",

    images: [
      { id: "img1", url: "/images/products/shirt5.jpg", alt: "Front View" },
      { id: "img2", url: "/images/products/shirt5b.jpg", alt: "Side View" },
      { id: "img3", url: "/images/products/shirt5c.jpg", alt: "Lifestyle View" },
    ],

    colors: [
      { id: "white", name: "White", label: "white", hex: "#FFFFFF" },
      { id: "black", name: "Black", label: "black", hex: "#111111" },
      { id: "tan", name: "Tan", label: "tan", hex: "#B67C4B" },
    ],

    sizes: [
      { id: "40", name: "40", label: "40" },
      { id: "41", name: "41", label: "41" },
      { id: "42", name: "42", label: "42" },
      { id: "43", name: "43", label: "43" },
      { id: "44", name: "44", label: "44" },
      { id: "45", name: "45", label: "45" },
    ],

    inStock: true,
    isActive: true,

    createdAt: "2026-07-18T11:20:00Z",
    updatedAt: "2026-07-18T11:20:00Z",
  },
  {
  id: "itm_06",
  sku: "SUN-BLK-006",
  name: "Oversized Shield Sunglasses",
  slug: "oversized-shield-sunglasses",
  category: "sunglasses",

  price: 85000,
  percentageDiscount: 0,

  shortDescription:
    "Bold wraparound shield sunglasses featuring a glossy acetate frame and UV400 smoke lenses.",

  longDescription:
    "Designed for a confident, fashion-forward look, these oversized shield sunglasses feature a lightweight high-gloss acetate frame paired with premium UV400 smoke lenses for maximum protection and comfort. The sculpted silhouette delivers a modern luxury aesthetic, making them the perfect finishing touch for both casual and elevated outfits.",

  featuredImage: "/images/products/sunglasses1.jpg",

  images: [
    {
      id: "img1",
      url: "/images/products/sunglasses1.jpg",
      alt: "Side View",
    },
    {
      id: "img2",
      url: "/images/products/sunglasses1b.jpg",
      alt: "Front View",
    },
    {
      id: "img3",
      url: "/images/products/sunglasses1c.jpg",
      alt: "Lifestyle View",
    },
  ],

  colors: [
    {
      id: "black",
      name: "Black",
      label: "black",
      hex: "#111111",
    },
    {
      id: "tortoise",
      name: "Tortoise",
      label: "tortoise",
      hex: "#5C4033",
    },
    {
      id: "crystal",
      name: "Crystal",
      label: "crystal",
      hex: "#F4F4F4",
    },
  ],

  sizes: [
    {
      id: "one-size",
      name: "one-size",
      label: "One Size",
    },
  ],

  inStock: true,
  isActive: true,

  createdAt: "2026-07-18T15:30:00Z",
  updatedAt: "2026-07-18T15:30:00Z",
},
{
  id: "itm_07",
  sku: "JKT-YLW-007",
  name: "Essential Track Jacket",
  slug: "essential-track-jacket",
  category: "jackets and coats",

  price: 42000,
  percentageDiscount: 0,

  shortDescription:
    "A lightweight zip-up track jacket designed for everyday comfort and effortless streetwear styling.",

  longDescription:
    "Crafted from a lightweight technical fabric, the Essential Track Jacket combines a relaxed silhouette with functional details including a full-length zipper, stand collar, elastic cuffs, and dual side pockets. Whether layered over a tee or paired with matching track pants, it delivers a clean athletic-inspired look suitable for everyday wear.",

  featuredImage: "/images/products/jacket2.jpg",

  images: [
    {
      id: "img1",
      url: "/images/products/jacket2.jpg",
      alt: "Front View",
    },
    {
      id: "img2",
      url: "/images/products/jacket2b.jpg",
      alt: "Back View",
    },
    {
      id: "img3",
      url: "/images/products/jacket2c.jpg",
      alt: "Lifestyle View",
    },
  ],

  colors: [
    {
      id: "yellow",
      name: "Mustard Yellow",
      label: "yellow",
      hex: "#E6C44D",
    },
    {
      id: "black",
      name: "Black",
      label: "black",
      hex: "#111111",
    },
    {
      id: "navy",
      name: "Navy",
      label: "navy",
      hex: "#223A5E",
    },
    {
      id: "olive",
      name: "Olive",
      label: "olive",
      hex: "#697348",
    },
  ],

  sizes: [
    {
      id: "s",
      name: "small",
      label: "S",
    },
    {
      id: "m",
      name: "medium",
      label: "M",
    },
    {
      id: "l",
      name: "large",
      label: "L",
    },
    {
      id: "xl",
      name: "extra-large",
      label: "XL",
    },
    {
      id: "xxl",
      name: "2x-large",
      label: "XXL",
    },
    {
      id: "3xl",
      name: "3x-large",
      label: "3XL",
    },
  ],

  inStock: true,
  isActive: true,

  createdAt: "2026-07-18T17:15:00Z",
  updatedAt: "2026-07-18T17:15:00Z",
},
{
  id: "itm_08",
  sku: "CAP-YLW-008",
  name: "Smiley Embroidered Dad Cap",
  slug: "smiley-embroidered-dad-cap",
  category: "hats",

  price: 12000,
  percentageDiscount: 0,

  shortDescription:
    "A classic six-panel dad cap featuring an embroidered smiley graphic and an adjustable back strap.",

  longDescription:
    "The Smiley Embroidered Dad Cap is crafted from durable cotton twill with a soft, unstructured crown for everyday comfort. Finished with a curved brim, embroidered ventilation eyelets, and an adjustable strap at the back, it's an easy accessory to complete casual, streetwear, or athleisure outfits.",

  featuredImage: "/images/products/cap1.jpg",

  images: [
    {
      id: "img1",
      url: "/images/products/cap1.jpg",
      alt: "Front View",
    },
    {
      id: "img2",
      url: "/images/products/cap1b.jpg",
      alt: "Side View",
    },
    {
      id: "img3",
      url: "/images/products/cap1c.jpg",
      alt: "Rear View",
    },
  ],

  colors: [
    {
      id: "mustard",
      name: "Mustard",
      label: "mustard",
      hex: "#D8A336",
    },
    {
      id: "black",
      name: "Black",
      label: "black",
      hex: "#111111",
    },
    {
      id: "white",
      name: "White",
      label: "white",
      hex: "#FFFFFF",
    },
    {
      id: "navy",
      name: "Navy",
      label: "navy",
      hex: "#223A5E",
    },
  ],

  sizes: [
    {
      id: "one-size",
      name: "one-size",
      label: "One Size",
    },
  ],

  inStock: true,
  isActive: true,

  createdAt: "2026-07-18T18:10:00Z",
  updatedAt: "2026-07-18T18:10:00Z",
},
{
  id: "itm_09",
  sku: "JNS-LBL-009",
  name: "Relaxed Wide-Leg Denim Jeans",
  slug: "relaxed-wide-leg-denim-jeans",
  category: "pants",

  price: 32000,
  percentageDiscount: 10,

  shortDescription:
    "Relaxed-fit wide-leg jeans crafted from premium washed denim for everyday comfort and effortless style.",

  longDescription:
    "The Relaxed Wide-Leg Denim Jeans feature a contemporary loose silhouette with a light vintage wash that pairs easily with oversized tees, hoodies, and jackets. Made from durable mid-weight cotton denim, they offer all-day comfort while maintaining their structure. Finished with classic five-pocket styling, belt loops, a zip fly, and subtle fading for a timeless casual look.",

  featuredImage: "/images/products/jeans2.jpg",

  images: [
    {
      id: "img1",
      url: "/images/products/jeans2.jpg",
      alt: "Front View",
    },
    {
      id: "img2",
      url: "/images/products/jeans2b.jpg",
      alt: "Back View",
    },
    {
      id: "img3",
      url: "/images/products/jeans2c.jpg",
      alt: "Lifestyle View",
    },
  ],

  colors: [
    {
      id: "light-blue",
      name: "Light Blue",
      label: "light-blue",
      hex: "#8EB6DD",
    },
    {
      id: "dark-blue",
      name: "Dark Blue",
      label: "dark-blue",
      hex: "#355C8C",
    },
    {
      id: "black",
      name: "Black",
      label: "black",
      hex: "#111111",
    },
    {
      id: "stone",
      name: "Stone Wash",
      label: "stone",
      hex: "#A9B9C9",
    },
  ],

  sizes: [
    {
      id: "28",
      name: "28",
      label: "28",
    },
    {
      id: "30",
      name: "30",
      label: "30",
    },
    {
      id: "32",
      name: "32",
      label: "32",
    },
    {
      id: "34",
      name: "34",
      label: "34",
    },
    {
      id: "36",
      name: "36",
      label: "36",
    },
    {
      id: "38",
      name: "38",
      label: "38",
    },
  ],

  inStock: true,
  isActive: true,

  createdAt: "2026-07-18T19:20:00Z",
  updatedAt: "2026-07-18T19:20:00Z",
},
{
  id: "itm_10",
  sku: "LOF-BKW-010",
  name: "Classic Two-Tone Penny Loafers",
  slug: "classic-two-tone-penny-loafers",
  category: "loafers",

  price: 65000,
  percentageDiscount: 15,

  shortDescription:
    "Premium black and white leather penny loafers featuring a chunky lug sole for modern everyday wear.",

  longDescription:
    "A contemporary take on the timeless penny loafer, this pair combines smooth black and white genuine leather with a durable lug outsole for added traction and comfort. Designed with a classic penny strap, cushioned leather footbed, and a refined round toe, these loafers effortlessly transition from smart casual occasions to elevated everyday styling.",

  featuredImage: "/images/products/loafers1.jpg",

  images: [
    {
      id: "img1",
      url: "/images/products/loafers1.jpg",
      alt: "Top View",
    },
    {
      id: "img2",
      url: "/images/products/loafers1b.jpg",
      alt: "Side View",
    },
    {
      id: "img3",
      url: "/images/products/loafers1c.jpg",
      alt: "Lifestyle View",
    },
  ],

  colors: [
    {
      id: "black-white",
      name: "Black / White",
      label: "black-white",
      hex: "#111111",
    },
    {
      id: "black",
      name: "Black",
      label: "black",
      hex: "#111111",
    },
    {
      id: "brown",
      name: "Brown",
      label: "brown",
      hex: "#6F4E37",
    },
    {
      id: "burgundy",
      name: "Burgundy",
      label: "burgundy",
      hex: "#6E1E2D",
    },
  ],

  sizes: [
    {
      id: "39",
      name: "39",
      label: "39",
    },
    {
      id: "40",
      name: "40",
      label: "40",
    },
    {
      id: "41",
      name: "41",
      label: "41",
    },
    {
      id: "42",
      name: "42",
      label: "42",
    },
    {
      id: "43",
      name: "43",
      label: "43",
    },
    {
      id: "44",
      name: "44",
      label: "44",
    },
    {
      id: "45",
      name: "45",
      label: "45",
    },
  ],

  inStock: true,
  isActive: true,

  createdAt: "2026-07-18T20:15:00Z",
  updatedAt: "2026-07-18T20:15:00Z",
},
];