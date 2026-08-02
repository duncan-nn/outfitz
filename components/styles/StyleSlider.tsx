"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { StyleItem } from "@/types/style";
import StyleCard from "../StyleCard";

type StyleSliderProps = {
  title: string;
  styles: StyleItem[];
};

export default function StyleSlider({
  title,
  styles,
}: StyleSliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    dragFree: false,
    align: "start",
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="relative w-full">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-4xl md:text-5xl font-bold capitalize text-sidebar-foreground">{title}</h2>

        <div className="hidden gap-2 md:flex">
          <button
            onClick={scrollPrev}
            className="flex h-10 w-10 items-center justify-center rounded-full border bg-accent transition hover:bg-accent/50"
          >
            <ChevronLeft className="text-sidebar-background" size={18} />
          </button>

          <button
            onClick={scrollNext}
            className="flex h-10 w-10 items-center justify-center rounded-full border bg-accent transition hover:bg-accent/50"
          >
            <ChevronRight className="text-sidebar-background" size={18} />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {styles.map((style) => (
            <div
              key={style.id}
              className="
                min-w-0
                flex-[0_0_50%]
                px-2
                lg:flex-[0_0_25%]
              "
            >
              <StyleCard style={style} />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Arrows */}

      <button
        onClick={scrollPrev}
        className="
          absolute
          left-1
          top-1/2
          z-20
          flex
          h-9
          w-9
          -translate-y-1/2
          items-center
          justify-center
          rounded-full
          border
          bg-accent
          shadow
          md:hidden
        "
      >
        <ChevronLeft className="text-sidebar-background" size={18} />
      </button>

      <button
        onClick={scrollNext}
        className="
          absolute
          right-1
          top-1/2
          z-20
          flex
          h-9
          w-9
          -translate-y-1/2
          items-center
          justify-center
          rounded-full
          border
          bg-accent
          shadow
          md:hidden
        "
      >
        <ChevronRight className="text-sidebar-background" size={18} />
      </button>
    </section>
  );
}