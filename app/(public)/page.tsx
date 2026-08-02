import { Suspense } from "react"
import { collections } from "@/data/collection"
import RecommendedStylesSection from "@/components/styles/RecommendedStylesSection"
import RecommendedStylesSkeleton from "@/components/styles/RecommendedStylesSkeleton"
import ShopCompleteOutfits from "@/components/home/ShopCompleteOutfit"
import HeroCarousel from "@/components/HeroCarousel"
import { Metadata } from "next"


export const metadata: Metadata = {
  title: "OUTFITZ | Made for Men on a Mission",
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
    title: "OUTFITZ | Made for Men on a Mission",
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

export default function HomePage() {

  return (
    <div className='mb-20'>
      <HeroCarousel slides={collections} />
      <div className="">
        <ShopCompleteOutfits />
      </div>
      <div className="px-4 md:px-6 lg:px-10 mt-10 md:mt-16">
        <Suspense fallback={<RecommendedStylesSkeleton />}>
          <RecommendedStylesSection />
        </Suspense>
      </div>
    </div>
  )
}
