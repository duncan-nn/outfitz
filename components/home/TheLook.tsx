
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

type Outfit = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  alternativeImage: string | null;
};

const AUTO_SLIDE_INTERVAL = 4500;

export default function TheLook() {
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const touchStartX = useRef<number | null>(null);

  /* ============================================================
     FETCH LATEST OUTFITS
  ============================================================ */


useEffect(() => {
  const controller = new AbortController();

  async function fetchOutfits() {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(
        "/api/store/outfits?sort=newest&limit=3&page=1",
        {
          signal: controller.signal,
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        console.error("Outfits API error:", data);

        throw new Error(
          data.debug || data.message || "Unable to load outfits."
        );
      }

      // const data = await response.json();

      if (!data.success) {
        throw new Error(
          data.message || "Failed to fetch outfits."
        );
      }

      const formattedOutfits = data.outfits.map(
        (outfit: {
          id: string;
          name: string;
          slug: string;
          featuredImage: string | null;
          images: {
            url: string;
            alt: string | null;
          }[];
        }) => ({
          id: outfit.id,
          name: outfit.name,
          slug: outfit.slug,
          image:
            outfit.featuredImage ||
            outfit.images[0]?.url ||
            null,
          alternativeImage:
            outfit.images[1]?.url ||
            outfit.featuredImage ||
            outfit.images[0]?.url ||
            null,
        })
      );

      setOutfits(formattedOutfits);
      setActiveIndex(0);
    } catch (err) {
      if (
        err instanceof Error &&
        err.name === "AbortError"
      ) {
        return;
      }

      console.error("TheLook fetch error:", err);
      setError("Unable to load the latest looks.");
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  }

  fetchOutfits();

  return () => controller.abort();
}, []);


  /* ============================================================
     CAROUSEL CONTROLS
  ============================================================ */

  const nextSlide = useCallback(() => {
    setActiveIndex((current) =>
      outfits.length > 0
        ? (current + 1) % outfits.length
        : 0
    );
  }, [outfits.length]);

  const previousSlide = useCallback(() => {
    setActiveIndex((current) =>
      outfits.length > 0
        ? (current - 1 + outfits.length) % outfits.length
        : 0
    );
  }, [outfits.length]);

  // Mobile autoplay
  useEffect(() => {
    if (isLoading || outfits.length < 2) return;

    const interval = window.setInterval(
      nextSlide,
      AUTO_SLIDE_INTERVAL
    );

    return () => window.clearInterval(interval);
  }, [isLoading, outfits.length, nextSlide]);

  /* ============================================================
     TOUCH / SWIPE
  ============================================================ */

  const handleTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current =
      event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (touchStartX.current === null) return;

    const touchEndX = event.changedTouches[0]?.clientX;

    if (touchEndX === undefined) return;

    const distance = touchStartX.current - touchEndX;
    const swipeThreshold = 45;

    if (distance > swipeThreshold) {
      nextSlide();
    } else if (distance < -swipeThreshold) {
      previousSlide();
    }

    touchStartX.current = null;
  };

  /* ============================================================
     IMAGE SKELETON
  ============================================================ */

  const LoadingCards = () => (
    <>
      {[1, 2, 3].map((item) => (
        <div key={item} className="min-w-0 animate-pulse">
          <div className="aspect-[3/4.15] w-full bg-neutral-100" />

          <div className="mt-4 h-3 w-2/3 bg-neutral-100" />
        </div>
      ))}
    </>
  );

  /* ============================================================
     OUTFIT CARD
  ============================================================ */

  const OutfitCard = ({
    outfit,
    index,
  }: {
    outfit: Outfit;
    index: number;
  }) => {
    if (!outfit.image) return null;

    const href = `/styles/${outfit.slug}`;

    return (
      <article className="min-w-0">
        <Link href={href} className="group block">
          <div className="relative aspect-[3/4.15] overflow-hidden bg-neutral-100">

            {/* Primary image */}
            <Image
              src={outfit.image}
              alt={outfit.name}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 28vw, 30vw"
              className="object-cover transition-opacity duration-700 ease-in-out group-hover:opacity-0"
            />

            {/* Alternative image */}
            {outfit.alternativeImage && (
              <Image
                src={outfit.alternativeImage}
                alt={`${outfit.name} - alternative view`}
                fill
                sizes="(min-width: 1024px) 28vw, 30vw"
                className="object-cover opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100"
              />
            )}

            {/* Hover CTA */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-500 group-hover:bg-black/10">
              <span className="border border-white bg-black/10 px-6 py-4 text-xs font-normal uppercase tracking-wide text-white opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100">
                Shop the look
              </span>
            </div>
          </div>

          {/* Caption */}
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-xs uppercase tracking-wide text-neutral-700">
              {outfit.name}
            </span>

            <span
              aria-hidden="true"
              className="text-sm transition-transform duration-300 group-hover:translate-x-1"
            >
              +
            </span>
          </div>
        </Link>
      </article>
    );
  };

  /* ============================================================
     RENDER
  ============================================================ */

  return (
    <section className="w-full bg-white px-5 py-16 text-neutral-950 sm:px-8 sm:py-20 lg:px-[7%] lg:py-28">
      <div className="mx-auto max-w-[1600px]">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.9fr_2.4fr] md:items-center md:gap-8 lg:gap-12">

          {/* EDITORIAL INTRODUCTION */}

          <div className="flex flex-col items-start">
            <span className="text-xs font-normal uppercase tracking-wide text-neutral-600">
              THE LOOK
            </span>

            <h2 className="mt-7 text-[2.1rem] font-normal leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.25rem]">
              See it.
              <br />
              Wear it.
              <br />
              Make it yours.
            </h2>

            <p className="mt-6 max-w-sm text-base leading-[1.65] text-neutral-600 sm:text-lg">
              Contemporary menswear, curated into looks that work.
            </p>

            <Link
              href="/styles"
              className="mt-10 inline-flex items-center gap-3 text-sm font-medium uppercase transition-opacity hover:opacity-60 md:mt-16"
            >
              See all

              <span
                aria-hidden="true"
                className="text-2xl leading-none"
              >
                →
              </span>
            </Link>
          </div>

          {/* DESKTOP: THREE OUTFIT CARDS */}

          <div className="hidden grid-cols-3 gap-4 md:grid lg:gap-5">

            {isLoading ? (
              <LoadingCards />
            ) : error ? (
              <p className="col-span-3 py-12 text-sm text-neutral-500">
                {error}
              </p>
            ) : outfits.length === 0 ? (
              <p className="col-span-3 py-12 text-sm text-neutral-500">
                No looks available at the moment.
              </p>
            ) : (
              outfits.map((outfit, index) => (
                <OutfitCard
                  key={outfit.id}
                  outfit={outfit}
                  index={index}
                />
              ))
            )}

          </div>

          {/* MOBILE: SWIPEABLE CAROUSEL */}

          <div className="min-w-0 md:hidden">

            {isLoading ? (
              <div className="animate-pulse">
                <div className="aspect-[3/4.15] w-full bg-neutral-100" />
                <div className="mt-4 h-3 w-2/3 bg-neutral-100" />
              </div>
            ) : error ? (
              <p className="py-12 text-sm text-neutral-500">
                {error}
              </p>
            ) : outfits.length === 0 ? (
              <p className="py-12 text-sm text-neutral-500">
                No looks available at the moment.
              </p>
            ) : (
              <>
                <div
                  className="overflow-hidden"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  aria-roledescription="carousel"
                  aria-label="Featured outfit looks"
                >
                  <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{
                      transform: `translateX(-${activeIndex * 100}%)`,
                    }}
                  >
                    {outfits.map((outfit, index) => (
                      <article
                        key={outfit.id}
                        className="w-full min-w-full flex-shrink-0"
                        aria-label={`${index + 1} of ${outfits.length}`}
                      >
                        <Link
                          href={`/styles/${outfit.slug}`}
                          className="group block"
                        >
                          <div className="relative aspect-[3/4.15] overflow-hidden bg-neutral-100">
                            {outfit.image && (
                              <Image
                                src={outfit.image}
                                alt={outfit.name}
                                fill
                                priority={index === 0}
                                sizes="calc(100vw - 40px)"
                                draggable={false}
                                className="object-cover"
                              />
                            )}
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-xs uppercase tracking-wide text-neutral-700">
                              {outfit.name}
                            </span>

                            <span aria-hidden="true" className="text-sm">
                              +
                            </span>
                          </div>
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>

                {/* CAROUSEL CONTROLS */}

                {outfits.length > 1 && (
                  <div className="mt-5 flex items-center justify-between">

                    <div className="flex items-center gap-2">
                      {outfits.map((outfit, index) => (
                        <button
                          key={outfit.id}
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          aria-label={`Show outfit ${index + 1}`}
                          aria-current={
                            activeIndex === index ? "true" : undefined
                          }
                          className={`h-1 transition-all duration-300 ${
                            activeIndex === index
                              ? "w-8 bg-neutral-900"
                              : "w-4 bg-neutral-300"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-5">
                      <button
                        type="button"
                        onClick={previousSlide}
                        aria-label="Previous outfit"
                        className="flex h-10 w-10 items-center justify-center text-xl transition-opacity hover:opacity-50"
                      >
                        ←
                      </button>

                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next outfit"
                        className="flex h-10 w-10 items-center justify-center text-xl transition-opacity hover:opacity-50"
                      >
                        →
                      </button>
                    </div>

                  </div>
                )}
              </>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
