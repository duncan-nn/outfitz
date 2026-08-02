export type ProductColor = {
  id: string;
  name: string;
  label: string;
  hex: string;
};

export type ProductSize = {
  id: string;
  name: string;
  label: string;
};

export type ProductImage = {
  id: string;
  url: string;
  alt: string;
};

export type ProductItem = {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: string;

  price: number;
  percentageDiscount: number;

  longDescription: string;
  shortDescription: string;

  featuredImage: string;
  images: ProductImage[];

  colors: ProductColor[];
  sizes: ProductSize[];

  inStock: boolean;
  isActive: boolean;

  createdAt: string;
  updatedAt: string;
};

export type PrimaryCategory = {
  id: string;
  slug: string;
  name: string;
};

export type SubCategory = {
  id: string;
  primaryCategoryId: string;
  slug: string;
  name: string;
};
