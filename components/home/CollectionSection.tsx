import Image from "next/image";
import Link from "next/link";

const collections = [
  {
    id: "casual-wear",
    eyebrow: "FEATURED COLLECTION",
    title: (
      <>
        Casual
        <br />
        Wear
      </>
    ),
    description: "Contemporary menswear, curated into looks that work.",
    linkText: "View Collection",
    href: "/styles?collection=street-essentials",
    image: "/images/looks/casual2.jpg",
    imageAlt: "Men's casual wear collection featuring a blue knit polo",
  },
  {
    id: "all-collections",
    eyebrow: "COLLECTION",
    title: (
      <>
        Explore
        <br />
        Collections
      </>
    ),
    description: "Contemporary menswear, curated into looks that work.",
    linkText: "Explore Collections",
    href: "/collections",
    image: "/images/looks/collections-cover.jpg",
    imageAlt: "Contemporary men's fashion from the OUTFITZ collection",
  },
];

export default function CollectionSection() {
  return (
    <section className="w-full bg-[#F0ECE9] px-5 py-16 text-neutral-950 sm:px-8 sm:py-20 lg:px-[7%] lg:py-28">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 md:grid-cols-2 md:gap-10 lg:gap-12">
        {collections.map((collection) => (
          <article
            key={collection.id}
            className="grid min-w-0 grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 md:items-start md:gap-5 lg:gap-8"
          >
            {/* Collection information */}
            <div className="flex flex-col items-start">
              <span className="text-xs font-normal uppercase tracking-[0.2em] text-neutral-700">
                {collection.eyebrow}
              </span>

              <h2 className="mt-7 text-[2.1rem] font-normal leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.25rem]">
                {collection.title}
              </h2>

              <p className="mt-6 max-w-sm text-base leading-[1.65] text-neutral-600 sm:text-lg">
                {collection.description}
              </p>

              <Link
                href={collection.href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium uppercase transition-opacity hover:opacity-60"
              >
                {collection.linkText}

                <span
                  aria-hidden="true"
                  className="text-2xl leading-none"
                >
                  →
                </span>
              </Link>
            </div>

            {/* Collection image */}
            <Link
              href={collection.href}
              aria-label={collection.linkText}
              className="group relative block w-full overflow-hidden bg-neutral-200"
            >
              <div className="relative aspect-[3/4.7] w-full overflow-hidden">
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 22vw, 22vw"
                  className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.025]"
                />
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}