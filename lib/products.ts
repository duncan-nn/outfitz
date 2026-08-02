import { subCategories } from "@/data/categories";
import { products } from "@/data/product";
import type { ProductItem, SubCategory } from "@/types/product";

const PAGE_SIZE = 20;

export type ProductQueryParams = {
  page?: number;
  search?: string;
  category?: string;
  sku?: string;
};

export async function getProductBySlug(
  slug: string
): Promise<ProductItem | null> {
  // Simulate an API request
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const product = products.find((product) => product.slug === slug);

  return product ?? null;
}

export async function getAllProducts({
  page = 1,
  search,
  category,
  sku,
}: ProductQueryParams): Promise<ProductItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  let filtered = products.filter((product) => product.isActive);

  const selectedCategory = subCategories.find(
    (c) => c.slug === category
  );

    if (selectedCategory) {
    filtered = filtered.filter(
      (product) =>
        product.category === selectedCategory.name
    );
  }

  if (search) {
    const query = search.toLowerCase();

    filtered = filtered.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query)
    );
  }

  // if (category) {
  //   filtered = filtered.filter(
  //     (product) => product.category === category
  //   );
  // }

  if (sku) {
    filtered = filtered.filter(
      (product) => product.sku === sku
    );
  }

  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  return filtered.slice(start, end);
}







export async function getAllProductCategories():Promise<SubCategory[] | null> {
  // Simulate an API request
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return subCategories;
}


export type ProductSortOption =
  | "Newest"
  | "Price Low To High"
  | "Price High To Low";

export function sortProducts(
  products: ProductItem[],
  sortBy: ProductSortOption
): ProductItem[] {
  const sorted = [...products];

  switch (sortBy) {
    case "Newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );

    case "Price Low To High":
      return sorted.sort((a, b) => a.price - b.price);

    case "Price High To Low":
      return sorted.sort((a, b) => b.price - a.price);

    default:
      return sorted;
  }
}