
import { Suspense } from 'react'
import { notFound } from "next/navigation";
import ProductDetail from '@/components/product/ProductDetail'
import { getProductBySlug } from '@/lib/products';
import RecommendedStylesSection from '@/components/styles/RecommendedStylesSection';
import RecommendedStylesSkeleton from '@/components/styles/RecommendedStylesSkeleton';
import { Metadata } from 'next';



type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};


export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  const currency = process.env.CURRENCY_SYMBOL || '₦';

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} - ${product.category} | OUTFITZ | Made for Men on a Mission`,
    description: `${product.shortDescription} Price: ${currency}${product.price.toLocaleString()}. ${
      product.inStock ? "In Stock" : "Out of Stock"
    }.`,
    keywords: [product.category, product.name.toLowerCase()],
    openGraph: {
    title: `${product.name} - ${product.category} | OUTFITZ | Made for Men on a Mission`,
    description:
      `${product.shortDescription} Price: ${currency}${product.price.toLocaleString()}. ${
      product.inStock ? "In Stock" : "Out of Stock"
    }.`,
    url: "https://outfitzbytoju.com",
    siteName: "OUTFITZ",
    images: [
      {
        url: `${product.featuredImage}`,
        width: 630,
        height: 630,
        alt: `${product.name}`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  };
}


export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mb-20">
      <ProductDetail product={product} />
      <section className="px-4 md:p-6 lg:p-10 mt-15">
        <Suspense fallback={<RecommendedStylesSkeleton />}>
          <RecommendedStylesSection />
        </Suspense>
      </section>
    </div>
  )
}
