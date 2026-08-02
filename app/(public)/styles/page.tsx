import React from 'react'
import { getCollections, getStyles } from '@/lib/styles'
import { notFound } from 'next/navigation'
import Header from './Header'
import StylesGrid from './StylesGrid';
import { Metadata } from 'next';

type StylePageProps = {
  searchParams: Promise<{
    page?: string;
    search?: string;
    collection?: string;
  }>;
};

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

export default async function StylesPage({ searchParams, }: StylePageProps) {
    const params = await searchParams;

    const stylesData = await getStyles({
      page: Number(params.page ?? 1),
      search: params.search,
      collection: params.collection,
    });

    const collections = await getCollections()

    if (!stylesData.styles) {
        notFound();
    }

  return (
    <div className="min-h-[70vh] mx-6 py-6">
        <div className=" max-w-7xl mx-auto">
            <Header 
                collectionTitle={stylesData.collectionName}
                collectionImage={stylesData.collectionImage}
                collectionDescription={stylesData.collectionDescription}
            />
            <StylesGrid 
                collections={collections}
                styles={stylesData.styles}
            />
        </div>
    </div>
  )
}