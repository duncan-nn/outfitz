
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { TouchEvent } from "react";

const AUTO_SLIDE_INTERVAL = 4500;
const SWIPE_THRESHOLD = 45;

type Product = {
  id: string;
  name: string;
  slug: string;
  featuredImage: string | null;
  images: {
    id: string;
    url: string;
    alt: string | null;
    sortOrder: number;
  }[];
  price: number | null;
  oldPrice: number | null;
  discount: number;
};

type ProductsResponse = {
  success: boolean;
  products: Product[];
  error?: string;
  message?: string;
};

const currencyFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

function formatPrice(price: number | null) {
  if (price === null || !Number.isFinite(price)) {
    return "Price unavailable";
  }

  return currencyFormatter.format(price);
}

/* -------------------------------------------------------------------------- */
/* Loading Skeleton                                                           */
/* -------------------------------------------------------------------------- */

function NewInSkeleton() {
  return (
    <section className="w-full bg-white px-5 py-16 text-neutral-950 sm:px-8 sm:py-20 lg:px-[7%] lg:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
          <div className="w-full">
            <div className="h-3 w-16 animate-pulse rounded bg-neutral-200" />
            <div className="mt-4 h-9 w-3/4 max-w-lg animate-pulse rounded bg-neutral-200" />
          </div>

          <div className="hidden h-4 w-16 animate-pulse rounded bg-neutral-200 sm:block" />
        </div>

        {/* Desktop skeleton */}
        <div className="hidden grid-cols-2 gap-x-6 gap-y-10 sm:grid sm:grid-cols-4 lg:gap-x-8">
          {[1, 2, 3, 4].map((item) => (
            <div key={item}>
              <div className="aspect-[3/4.4] animate-pulse bg-neutral-100" />
              <div className="mt-4 h-3 w-2/3 animate-pulse rounded bg-neutral-200" />
              <div className="mt-3 h-3 w-1/3 animate-pulse rounded bg-neutral-200" />
            </div>
          ))}
        </div>

        {/* Mobile skeleton */}
        <div className="sm:hidden">
          <div className="aspect-[3/4.4] w-full animate-pulse bg-neutral-100" />
          <div className="mt-4 h-3 w-2/3 animate-pulse rounded bg-neutral-200" />
          <div className="mt-3 h-3 w-1/3 animate-pulse rounded bg-neutral-200" />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Error State                                                                */
/* -------------------------------------------------------------------------- */

function NewInError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <section className="w-full bg-white px-5 py-16 text-neutral-950 sm:px-8 sm:py-20 lg:px-[7%] lg:py-28">
      <div className="mx-auto flex min-h-[250px] max-w-[1600px] items-center justify-center">
        <div className="max-w-md text-center">
          <h2 className="text-xl font-medium">
            Unable to load new arrivals
          </h2>

          <p className="mt-3 text-sm text-neutral-500">
            {message}
          </p>

          <button
            type="button"
            onClick={onRetry}
            className="mt-6 border border-neutral-900 px-6 py-3 text-xs font-medium uppercase tracking-wide transition-colors hover:bg-neutral-900 hover:text-white"
          >
            Try again
          </button>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Empty State                                                                */
/* -------------------------------------------------------------------------- */

function NewInEmpty() {
  return (
    <div className="flex min-h-[250px] items-center justify-center">
      <div className="text-center">
        <h3 className="text-lg font-medium">
          No new arrivals yet
        </h3>

        <p className="mt-2 text-sm text-neutral-500">
          Check back soon for our latest pieces.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Product Card                                                               */
/* -------------------------------------------------------------------------- */

function ProductCard({
  product,
}: {
  product: Product;
}) {
  const image =
    product.featuredImage || product.images[0]?.url;

  const alternativeImage =
    product.images[1]?.url || image;

  if (!image) return null;

  return (
    <article className="min-w-0">
      <Link
        href={`/shop/${product.slug}`}
        className="group block"
      >
        <div className="relative aspect-[3/4.4] overflow-hidden bg-[#F0EEEB]">
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 22vw, 50vw"
            className={`object-cover transition-opacity duration-700 ease-in-out ${
              alternativeImage
                ? "group-hover:opacity-0"
                : ""
            }`}
          />

          {alternativeImage && alternativeImage !== image && (
            <Image
              src={alternativeImage}
              alt={`${product.name} alternative view`}
              fill
              sizes="(min-width: 1280px) 22vw, (min-width: 768px) 22vw, 50vw"
              className="object-cover opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100"
            />
          )}
        </div>

        <div className="mt-3 space-y-1">
          <p className="text-xs font-normal uppercase tracking-wide text-neutral-700">
            {product.name}
          </p>

          <div className="flex items-center gap-2">
            <p className="text-sm text-neutral-600">
              {formatPrice(product.price)}
            </p>

            {product.oldPrice !== null && (
              <p className="text-xs text-neutral-400 line-through">
                {formatPrice(product.oldPrice)}
              </p>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* New In Section                                                             */
/* -------------------------------------------------------------------------- */

export default function NewIn() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeIndex, setActiveIndex] = useState(0);

  const touchStartX = useRef<number | null>(null);

  /* ------------------------------------------------------------------------ */
  /* Fetch Products                                                           */
  /* ------------------------------------------------------------------------ */

  const fetchProducts = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(
          "/api/store/products?sort=newest&limit=4&page=1",
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
            cache: "no-store",
            signal,
          }
        );

        const data: ProductsResponse = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.error ||
              data.message ||
              "Unable to load new arrivals."
          );
        }

        // Only display products with an available image.
        const latestProducts = (data.products ?? []).filter(
          (product) =>
            Boolean(
              product.featuredImage ||
                product.images?.[0]?.url
            )
        );

        setProducts(latestProducts);
        setActiveIndex(0);
      } catch (error) {
        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          return;
        }

        console.error("New In fetch error:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Unable to load new arrivals."
        );

        setProducts([]);
      } finally {
        if (!signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();

    fetchProducts(controller.signal);

    return () => controller.abort();
  }, [fetchProducts]);

  /* ------------------------------------------------------------------------ */
  /* Carousel Controls                                                        */
  /* ------------------------------------------------------------------------ */

  const nextSlide = useCallback(() => {
    if (products.length <= 1) return;

    setActiveIndex(
      (current) => (current + 1) % products.length
    );
  }, [products.length]);

  const previousSlide = useCallback(() => {
    if (products.length <= 1) return;

    setActiveIndex(
      (current) =>
        (current - 1 + products.length) % products.length
    );
  }, [products.length]);

  // Automatically advance the mobile carousel.
  useEffect(() => {
    if (products.length <= 1) return;

    const interval = window.setInterval(
      nextSlide,
      AUTO_SLIDE_INTERVAL
    );

    return () => window.clearInterval(interval);
  }, [nextSlide, products.length]);

  /* ------------------------------------------------------------------------ */
  /* Touch / Swipe                                                             */
  /* ------------------------------------------------------------------------ */

  const handleTouchStart = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current =
      event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    if (touchStartX.current === null) return;

    const touchEndX = event.changedTouches[0]?.clientX;

    if (touchEndX === undefined) return;

    const distance = touchStartX.current - touchEndX;

    if (distance > SWIPE_THRESHOLD) {
      nextSlide();
    } else if (distance < -SWIPE_THRESHOLD) {
      previousSlide();
    }

    touchStartX.current = null;
  };

  /* ------------------------------------------------------------------------ */
  /* Loading / Error States                                                   */
  /* ------------------------------------------------------------------------ */

  if (isLoading) {
    return <NewInSkeleton />;
  }

  if (error) {
    return (
      <NewInError
        message={error}
        onRetry={() => fetchProducts()}
      />
    );
  }

  if (products.length === 0) {
    return (
      <section className="w-full bg-white px-5 py-16 text-neutral-950 sm:px-8 sm:py-20 lg:px-[7%] lg:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-8">
            <span className="text-xs font-normal uppercase tracking-[0.2em] text-neutral-600">
              JUST IN
            </span>

            <h2 className="mt-2 max-w-3xl text-[2.1rem] font-normal leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.25rem]">
              New pieces worth making room for.
            </h2>
          </div>

          <NewInEmpty />
        </div>
      </section>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Render                                                                   */
  /* ------------------------------------------------------------------------ */

  return (
    <section className="w-full bg-white px-5 py-16 text-neutral-950 sm:px-8 sm:py-20 lg:px-[7%] lg:py-28">
      <div className="mx-auto max-w-[1600px]">
        {/* Section heading */}
        <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
          <div className="min-w-0">
            <span className="text-xs font-normal uppercase tracking-[0.2em] text-neutral-600">
              JUST IN
            </span>

            <h2 className="mt-2 max-w-3xl text-[2.1rem] font-normal leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.25rem]">
              New pieces worth making room for.
            </h2>
          </div>

          {/* Desktop See All link */}
          <Link
            href="/shop?sort=newest"
            className="mb-1 hidden shrink-0 items-center gap-2 text-sm font-medium uppercase transition-opacity hover:opacity-60 sm:inline-flex"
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

        {/* Desktop product grid */}
        <div className="hidden grid-cols-2 gap-x-6 gap-y-10 sm:grid md:grid-cols-4 lg:gap-x-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {/* Mobile single-card carousel */}
        <div className="sm:hidden">
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-roledescription="carousel"
            aria-label="New arrivals"
          >
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${activeIndex * 100}%)`,
              }}
            >
              {products.map((product, index) => {
                const image =
                  product.featuredImage ||
                  product.images[0]?.url;

                if (!image) return null;

                return (
                  <article
                    key={product.id}
                    className="w-full min-w-full flex-shrink-0"
                    aria-label={`${index + 1} of ${products.length}`}
                  >
                    <Link
                      href={`/shop/${product.slug}`}
                      className="block"
                    >
                      <div className="relative aspect-[3/4.4] overflow-hidden bg-[#F0EEEB]">
                        <Image
                          src={image}
                          alt={product.name}
                          fill
                          priority={index === 0}
                          sizes="calc(100vw - 40px)"
                          draggable={false}
                          className="object-cover"
                        />
                      </div>

                      <div className="mt-3 space-y-1">
                        <p className="text-xs font-normal uppercase tracking-wide text-neutral-700">
                          {product.name}
                        </p>

                        <div className="flex items-center gap-2">
                          <p className="text-sm text-neutral-600">
                            {formatPrice(product.price)}
                          </p>

                          {product.oldPrice !== null && (
                            <p className="text-xs text-neutral-400 line-through">
                              {formatPrice(product.oldPrice)}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Mobile controls */}
          {products.length > 1 && (
            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {products.map((product, index) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show product ${index + 1}`}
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

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={previousSlide}
                  aria-label="Previous product"
                  className="flex h-10 w-10 items-center justify-center text-xl transition-opacity hover:opacity-50"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next product"
                  className="flex h-10 w-10 items-center justify-center text-xl transition-opacity hover:opacity-50"
                >
                  →
                </button>
              </div>
            </div>
          )}

          {/* Mobile See All link */}
          <Link
            href="/shop?sort=newest"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium uppercase transition-opacity hover:opacity-60"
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
      </div>
    </section>
  );
}
