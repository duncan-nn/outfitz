"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { CollectionItem } from "@/types/collection";

interface CollectionNavigationProps {
  collections: CollectionItem[];
}

export default function CategoryNavigation({collections}: CollectionNavigationProps) {
  const router = useRouter();

  const autoplay = Autoplay({
    delay: 4000,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
  });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: true,
      containScroll: "trimSnaps",
    },
    [autoplay]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  // const scrollTo = useCallback(
  //   (index: number) => {
  //     emblaApi?.scrollTo(index);
  //   },
  //   [emblaApi]
  // );

  const scrollTo = useCallback(
    (index: number, collectionSlug: string) => {
      emblaApi?.scrollTo(index);

      router.push(`/styles?collection=${collectionSlug}&page=1`);
    },
    [emblaApi, router]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;

    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
      <div className="w-full bg-accent rounded-2xl">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3">
          {/* LEFT BUTTON */}

          <button
            onClick={scrollPrev}
            className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-neutral-200"
          >
            <ChevronLeft className="size-5" />
          </button>

          {/* CAROUSEL */}

          <div className="overflow-hidden flex-1" ref={emblaRef}>
            <div className="flex">
              {(collections ?? []).map((collection, index) => (
                <button
                  key={collection.id}
                  onClick={() => scrollTo(index, collection.slug)}
                  className="mr-6 shrink-0"
                >
                  <div className="flex flex-col items-center">
                    <span
                      className={`whitespace-nowrap text-sm transition-colors duration-300 capitalize ${
                        selectedIndex === index
                          ? "text-sidebar-foreground"
                          : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
                      }`}
                    >
                      {collection.name}
                    </span>

                    <div
                      className={`mt-2 h-[2px] w-full origin-center transition-all duration-300 ${
                        selectedIndex === index
                          ? "scale-x-100 bg-foreground"
                          : "scale-x-0 bg-transparent"
                      }`}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT BUTTON */}

          <button
            onClick={scrollNext}
            className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-neutral-200"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
  );
}