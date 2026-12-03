import type { Metadata } from "next";
import { notFound } from "next/navigation";

import StyleDetail from "@/components/styles/StyleDetail";
import type { StyleItem } from "@/types/style";

type StylePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

type OutfitResponse = {
  success: boolean;
  outfit: StyleItem;
  message?: string;
};

/**
 * Fetch an outfit by slug from the public API.
 */
async function getOutfitBySlug(
  slug: string
): Promise<StyleItem | null> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000";

    const response = await fetch(
      `${baseUrl}/api/store/outfits/slug/${encodeURIComponent(
        slug
      )}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }

      throw new Error(
        `Failed to fetch outfit: ${response.status}`
      );
    }

    const data: OutfitResponse = await response.json();

    if (!data.success || !data.outfit) {
      return null;
    }

    return data.outfit;
  } catch (error) {
    console.error("getOutfitBySlug error:", error);

    return null;
  }
}

/**
 * SEO metadata
 */
export async function generateMetadata({
  params,
}: StylePageProps): Promise<Metadata> {
  const { slug } = await params;

  const style = await getOutfitBySlug(slug);

  if (!style) {
    return {
      title: "Outfit Not Found",
      description:
        "The requested outfit could not be found.",
    };
  }

  const collectionName =
    style.collection?.name || "OUTFITZ";

  const title = `${style.name} - ${collectionName} | OUTFITZ`;

  const description =
    style.shortDescription ||
    `Discover ${style.name} from OUTFITZ.`;

  return {
    title,

    description,

    keywords: [
      style.name,
      collectionName,
      ...(style.shortDescription
        ? [style.shortDescription]
        : []),
    ],

    openGraph: {
      title,

      description,

      url: `https://outfitzbytoju.com/style/${style.slug}`,

      siteName: "OUTFITZ",

      images: style.featuredImage
        ? [
            {
              url: style.featuredImage,
              width: 630,
              height: 630,
              alt: style.name,
            },
          ]
        : [],

      locale: "en_US",

      type: "website",
    },
  };
}

/**
 * Outfit detail page
 */
export default async function StylePage({
  params,
}: StylePageProps) {
  const { slug } = await params;

  const style = await getOutfitBySlug(slug);

  if (!style) {
    notFound();
  }

  return (
    <div className="mb-20">
      <StyleDetail style={style} />
    </div>
  );
}