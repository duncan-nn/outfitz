import Image from "next/image";
import Link from "next/link";

import { CollectionItem } from "@/types/collection";

type CollectionCardProps = {
  collection: CollectionItem;
};

export default function CollectionCard({
  collection,
}: CollectionCardProps) {
  const collectionHref = `/styles?collection=${encodeURIComponent(
    collection.slug
  )}&page=1`;

  return (
    <article className="group grid min-w-0 grid-cols-1 gap-6 sm:gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-10 lg:gap-16">
      {/* Collection image */}
      <Link
        href={collectionHref}
        aria-label={`Explore ${collection.name} collection`}
        className="relative block w-full md:w-[50%] overflow-hidden bg-[#e7e1dd]"
      >
        <div className="relative aspect-[5/7] w-400px overflow-hidden md:aspect-[5/8]">
          <Image
            src={collection.coverImage}
            alt={collection.name}
            fill
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 38vw, 30vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
      </Link>

      {/* Collection information */}
      <div className="flex min-w-0 flex-col items-start px-1 pb-2 md:px-0 md:py-6">
        <h2 className="text-[2rem] font-normal leading-[1.12] tracking-tight text-neutral-950 sm:text-4xl lg:text-[2.25rem] capitalize">
          {collection.name}
        </h2>        
        <p className="mt-6 text-base leading-[1.65] text-neutral-600 sm:text-lg">
          {collection.description?.split(/\s+/).slice(0, 24).join(" ")}
        </p>

        <Link
          href={collectionHref}
          className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium uppercase tracking-[0.04em] text-neutral-800 transition-opacity duration-300 hover:opacity-60 sm:mt-7"
        >
          View collection
          <span aria-hidden="true" className="text-base leading-none">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}