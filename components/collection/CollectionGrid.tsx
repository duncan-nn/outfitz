import { CollectionItem } from "@/types/collection";
import CollectionCard from "./CollectionCard";

type CollectionGridProps = {
  collections: CollectionItem[];
};

export default function CollectionGrid({
  collections,
}: CollectionGridProps) {
  return (
    <section className="w-full bg-[#F0ECE9] px-5 pb-16 pt-8 text-neutral-950 sm:px-8 sm:pb-20 sm:pt-10 lg:px-[7%] lg:pb-28 lg:pt-12">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-y-14 sm:gap-y-16 md:gap-y-20 lg:gap-y-24">
        {collections.map((collection) => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}
      </div>
    </section>
  );
}

