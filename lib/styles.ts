import { collections } from "@/data/collection";
import { products } from "@/data/product";
import { styles } from "@/data/styles";
import { CollectionItem } from "@/types/collection";
import { ProductItem } from "@/types/product";
import { StyleItem } from "@/types/style";

const PAGE_SIZE = 20;

export type StyleQueryParams = {
  page?: number;
  search?: string;
  collection?: string;
};


export async function getStyleBySlug(
  slug: string
): Promise<StyleItem | null> {
  // Simulate an API request
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const style = styles.find((style) => style.slug === slug);
  return style ?? null;
}

export async function getStyleProducts(
  productIds: string[]
): Promise<ProductItem[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return products.filter((product) => productIds.includes(product.id));
}

export type StylesResponse = {
  collectionName: string;
  collectionDescription: string;
  collectionImage: string;
  styles: StyleItem[];
};

export async function getStyles({
  page = 1,
  search,
  collection,
}: StyleQueryParams): Promise<StylesResponse> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 4000));

  let filtered = styles.filter((style) => style.isActive);

  if (search) {
    const query = search.toLowerCase();

    filtered = filtered.filter(
      (style) =>
        style.name.toLowerCase().includes(query) ||
        style.shortDescription.toLowerCase().includes(query)
    );
  }

  const selectedCollection = collections.find(
    (c) => c.slug === collection
  );

  if (selectedCollection) {
    filtered = filtered.filter(
      (style) =>
        style.collection === selectedCollection.name
    );
  }

  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  return {
    collectionName: selectedCollection?.name ?? "",
    collectionDescription: selectedCollection?.description ?? "",
    collectionImage: selectedCollection?.coverImage ?? "",
    styles: filtered.slice(start, end),
  };
}


export async function getCollections(): Promise<CollectionItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 4000));
  return collections;
}

export async function getRecommendedStyles(): Promise<StyleItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 4000));
  return styles;
}