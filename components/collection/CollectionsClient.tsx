"use client";

import { useEffect, useState } from "react";
import CollectionGrid from "@/components/collection/CollectionGrid";
import HeroCarousel from "@/components/HeroCarousel";
import { CollectionItem } from "@/types/collection";
import CollectionHero from "./CollectionHero";

type CollectionsResponse = {
  success: boolean;
  data?: CollectionItem[];
  message?: string;
};

function CollectionsLoading() {
  return (
    <div className="mb-20 animate-pulse">
      {/* Hero skeleton */}
      <div className="relative h-[520px] md:h-[700px] w-full overflow-hidden bg-muted">
        <div className="absolute inset-0 bg-black/5" />

        <div className="absolute inset-x-6 bottom-8 md:inset-x-14 md:bottom-14">
          <div className="h-10 md:h-20 w-2/3 max-w-xl rounded-md bg-black/10" />
          <div className="mt-8 h-10 w-32 rounded-full bg-black/10" />
        </div>
      </div>

      {/* Grid skeleton */}
      <div className="w-full mt-10 md:mt-15 px-4 md:px-6 lg:px-10">
        <div className="h-12 md:h-20 w-2/3 max-w-2xl rounded-md bg-muted" />

        <div className="w-full mt-6 md:mt-8">
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="aspect-[4/3] rounded-lg bg-muted"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CollectionsError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold text-sidebar-foreground">
          Unable to load collections
        </h1>

        <p className="mt-3 text-sm text-muted-foreground">
          {message}
        </p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-6 rounded-full bg-sidebar-foreground px-6 py-3 text-sm font-medium text-sidebar transition hover:opacity-90"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export default function CollectionsClient() {
  const [collections, setCollections] = useState<CollectionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCollections = async (signal?: AbortSignal) => {
    try {
      setIsLoading(true);
      setError("");

      const response = await fetch("/api/store/collections", {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
        signal,
      });

      const result: CollectionsResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to fetch collections."
        );
      }

      setCollections(result.data ?? []);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      setError(
        error instanceof Error
          ? error.message
          : "Failed to fetch collections."
      );
      setCollections([]);
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    fetchCollections(controller.signal);

    return () => controller.abort();
  }, []);

  if (isLoading) {
    return <CollectionsLoading />;
  }

  if (error) {
    return (
      <CollectionsError
        message={error}
        onRetry={() => fetchCollections()}
      />
    );
  }

  if (collections.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-sidebar-foreground">
            No collections available
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Check back soon for our latest collections.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 bg-[#F0ECE9]">
      {/* <HeroCarousel slides={collections} /> */}
      <CollectionHero />
      <CollectionGrid collections={collections} />

      {/* <div className="w-full mt-10 md:mt-15 px-4 md:px-6 lg:px-10">
        <h1 className="text-5xl md:text-7xl text-sidebar-foreground font-bold capitalize">
          Latest Collections
        </h1>

        <div className="w-full mt-6 md:mt-8">
          <CollectionGrid collections={collections} />
        </div>
      </div> */}
    </div>
  );
}
