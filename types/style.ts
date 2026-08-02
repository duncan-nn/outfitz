export type StyleImage = {
  id: string;
  url: string;
  alt: string;
};

export type StyleItem = {
    id: string;
    name: string;
    slug: string;
    collection: string;

    longDescription: string;
    shortDescription: string;

    featuredImage: string;
    images: StyleImage[];

    products: string[];

    isActive: boolean;
    createdAt: string;
    updatedAt: string;
};

export type Collection = {
  id: string;
  slug: string;
  name: string;
  coverImage: string;
};
