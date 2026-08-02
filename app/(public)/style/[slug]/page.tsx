
import StyleDetail from '@/components/styles/StyleDetail';
import { getStyleBySlug, getStyleProducts } from '@/lib/styles';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react'

type StylePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: StylePageProps): Promise<Metadata> {
  const { slug } = await params;
  const style = await getStyleBySlug(slug);

  if (!style) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${style.name} - ${style.collection} | OUTFITZ | Made for Men on a Mission`,
    description: `${style.shortDescription}`,
    keywords: [style.name, style.shortDescription],
    openGraph: {
    title: `${style.name} - ${style.collection} | OUTFITZ | Made for Men on a Mission`,
    description:
      `${style.shortDescription}`,
    url: "https://outfitzbytoju.com",
    siteName: "OUTFITZ",
    images: [
      {
        url: `${style.featuredImage}`,
        width: 630,
        height: 630,
        alt: `${style.name}`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  };
}

export default async function StylePage({ params }: StylePageProps) {
  const { slug } = await params;

  const style = await getStyleBySlug(slug);

  if (!style) {
    notFound();
  }

  const associatedProducts = await getStyleProducts(style.products);
  
  return (
    <div className="mb-20">
        <StyleDetail 
        style={style}
        associatedProducts={associatedProducts} />
    </div>
  )
}
