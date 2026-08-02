"use client";

import Image from "next/image";
import Link from "next/link";

import {
    useCallback,
    useEffect,
    useState,
} from "react";

import { motion, AnimatePresence } from "framer-motion";

import useEmblaCarousel from "embla-carousel-react";
import Fade from "embla-carousel-fade";
import Autoplay from "embla-carousel-autoplay";

import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { CollectionItem } from "@/types/collection";


type Props = {
    slides: CollectionItem[];
};

export default function HeroCarousel({
    slides,
}: Props) {
    const autoplay = Autoplay({
        delay: 5000,
        stopOnInteraction: true,
        stopOnMouseEnter: true,
    });

    const [emblaRef, emblaApi] = useEmblaCarousel(
        {
            loop: true,
        },
        [Fade(), autoplay]
    );

    const [selected, setSelected] = useState(0);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelected(emblaApi.selectedScrollSnap());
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
        <section className="relative overflow-hidden">
            <div
                className="overflow-hidden"
                ref={emblaRef}
            >
                <div className="flex">
                    {slides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className="relative min-w-0 flex-[0_0_100%]"
                        >
                            <div className="relative h-[520px] md:h-[700px]">
                                {/* Background */}
                                <motion.div
                                    animate={{
                                        scale:
                                            selected === index
                                                ? 1.08
                                                : 1,
                                    }}
                                    transition={{
                                        duration: 8,
                                        ease: "easeOut",
                                    }}
                                    className="absolute inset-0"
                                >
                                    <Image
                                        src={slide.coverImage}
                                        alt={slide.name}
                                        fill
                                        priority={index === 0}
                                        className="object-cover"
                                    />
                                </motion.div>
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
                                {/* Text */}
                                <div className="absolute inset-0 flex items-end justify-between p-6 md:p-14">
                                    <AnimatePresence mode="wait">
                                        {selected === index && (
                                            <motion.div
                                                key={slide.id}
                                                initial={{
                                                    opacity: 0,
                                                    y: 40,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                exit={{
                                                    opacity: 0,
                                                    y: 30,
                                                }}
                                                transition={{
                                                    duration: .7,
                                                }}
                                                className="max-w-md"
                                            >
                                                <h1 className="text-3xl md:text-7xl capitalize font-semibold leading-none text-white">
                                                    {slide.name}
                                                </h1>
                                                <motion.div
                                                    initial={{
                                                        opacity: 0,
                                                        y: 20,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        y: 0,
                                                    }}
                                                    transition={{
                                                        delay: .25,
                                                    }}
                                                    className="mt-8"
                                                >
                                                    <Link
                                                        href={`/styles?collection=${slide.slug}&page=1`}
                                                        className="inline-flex items-center rounded-full border border-white/60 bg-white/10 backdrop-blur-md px-8 py-3 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black"
                                                    >
                                                        Shop Now
                                                    </Link>
                                                </motion.div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Previous */}
            <button
                onClick={() => emblaApi?.scrollPrev()}
                className="absolute left-6 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 backdrop-blur-md p-3 text-white transition hover:bg-white hover:text-black lg:flex"
            >
                <ChevronLeft size={22} />
            </button>
            {/* Next */}
            <button
                onClick={() => emblaApi?.scrollNext()}
                className="absolute right-6 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 backdrop-blur-md p-3 text-white transition hover:bg-white hover:text-black lg:flex"
            >
                <ChevronRight size={22} />
            </button>
            {/* Pagination */}
            <div className="absolute right-8 top-1/2 lg:top-auto lg:bottom-0 flex -translate-y-1/2 flex-col gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => emblaApi?.scrollTo(index)}
                        className={`rounded-full border border-white transition-all duration-500

                        ${
                            selected === index
                                ? "h-8 w-2 bg-white"
                                : "h-2 w-2 bg-transparent hover:bg-white/60"
                        }
                        `}
                    />
                ))}
            </div>
        </section>
    );
}