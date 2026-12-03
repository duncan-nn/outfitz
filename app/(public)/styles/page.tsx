import React from "react";
import StylesGrid from "./StylesGrid";
import { Metadata } from "next";
import { getCollections } from "@/lib/collections";

export const metadata: Metadata = {
  title: "Shop Complete OUTFITZ | Made for Men on a Mission",
  description:
    "Discover curated men's outfits designed for ambitious men building wealth, influence, and confidence. OUTFITZ helps you dress with purpose for every occasion, from business meetings to weekend escapes.",
  keywords: [
    "men's fashion",
    "men's outfits",
    "men's style",
    "smart casual",
    "business casual",
    "men's clothing",
    "curated outfits",
    "fashion for men",
    "OUTFITZ by Toju",
  ],
  openGraph: {
    title: "Shop Complete OUTFITZ | Made for Men on a Mission",
    description:
      "Curated men's outfits for ambitious men who value quality, confidence, and presentation. Discover complete looks designed for business, lifestyle, and every important moment.",
    url: "https://outfitzbytoju.com",
    siteName: "OUTFITZ",
    images: [
      {
        url: "/images/og/home-og.jpg",
        width: 1200,
        height: 630,
        alt: "OUTFITZ - Made for Men on a Mission",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OUTFITZ | Made for Men on a Mission",
    description:
      "Complete men's outfits curated for ambitious men who want to dress with confidence, purpose, and style.",
    creator: "@pedrotech",
    images: ["/images/og/home-og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

type StylesPageProps = {
  searchParams: Promise<{
    collection?: string;
    page?: string;
    search?: string;
    sort?: string;
    limit?: string;
  }>;
};

export default async function StylesPage({
  searchParams,
}: StylesPageProps) {
  const params = await searchParams;

  const collections = await getCollections();

  const collectionSlug =
    params.collection?.trim() || undefined;

  const pageParam = Number(params.page || "1");
  const page =
    Number.isFinite(pageParam) && pageParam > 0
      ? Math.floor(pageParam)
      : 1;

  const search =
    params.search?.trim() || "";

  const sort =
    params.sort?.trim() || "featured";

  return (
    <div className="min-h-[70vh] mx-6 py-6">
      <div className="max-w-7xl mx-auto">
        <StylesGrid
          collections={collections}
          collectionSlug={collectionSlug}
          page={page}
          search={search}
          sort={sort}
        />
      </div>
    </div>
  );
}
