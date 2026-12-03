import { Metadata } from "next"
import Hero from "@/components/home/Hero"
import TheLook from "@/components/home/TheLook"
import CollectionSection from "@/components/home/CollectionSection"
import NewIn from "@/components/home/NewIn"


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
      <Hero />
      <TheLook />
      <CollectionSection />
      <NewIn />
    </div>
  )
}
