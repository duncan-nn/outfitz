"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import Link from "next/link";

import { CollectionItem } from "@/types/collection";
import { StyleItem } from "@/types/style";

import CollectionNavigation from "@/components/category-navigation/CollectionNavigation";
import StyleCard from "@/components/StyleCard";

import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface StylesGridProps {
  collections: CollectionItem[];
  collectionSlug?: string;
  page?: number;
  search?: string;
  sort?: string;
}

type OutfitsResponse = {
  success: boolean;
  outfits: StyleItem[];
  count: number;
  pagination?: {
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};

type SortOption =
  | "featured"
  | "newest"
  | "price-low"
  | "price-high";

const fetcher = async (url: string): Promise<OutfitsResponse> => {
  const response = await fetch(url, {
    method: "GET",
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.message ||
        data?.error ||
        "Failed to load outfits."
    );
  }

  return data;
};

export default function StylesGrid({
  collections,
  collectionSlug,
  page = 1,
  search = "",
  sort = "featured",
}: StylesGridProps) {
  const [sortBy, setSortBy] =
    useState<SortOption>(
      sort as SortOption
    );

  const apiUrl = useMemo(() => {
    const params = new URLSearchParams();

    if (collectionSlug) {
      params.set("collection", collectionSlug);
    }

    if (page > 1) {
      params.set("page", String(page));
    }

    if (search) {
      params.set("search", search);
    }

    if (sortBy !== "featured") {
      params.set("sort", sortBy);
    }

    const query = params.toString();

    return query
      ? `/api/store/outfits?${query}`
      : "/api/store/outfits";
  }, [collectionSlug, page, search, sortBy]);

  const {
    data,
    error,
    isLoading,
    isValidating,
  } = useSWR<OutfitsResponse>(
    apiUrl,
    fetcher,
    {
      revalidateOnFocus: false,
      keepPreviousData: true,
    }
  );

  const styles = data?.outfits ?? [];

  const sortedStyles = useMemo(() => {
    const sorted = [...styles];

    switch (sortBy) {
      case "newest":
        return sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );

      case "price-low":
      case "price-high":
        return sorted;

      case "featured":
      default:
        return sorted;
    }
  }, [styles, sortBy]);

  const buildPageUrl = (nextPage: number) => {
    const params = new URLSearchParams();

    if (collectionSlug) {
      params.set("collection", collectionSlug);
    }

    params.set("page", String(nextPage));

    if (search) {
      params.set("search", search);
    }

    if (sortBy !== "featured") {
      params.set("sort", sortBy);
    }

    return `/styles?${params.toString()}`;
  };

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="sticky top-0 z-40 bg-background pb-2">
          <CollectionNavigation collections={collections} />

          <div className="mt-2 flex items-center justify-between">
            <div className="h-6 w-20 animate-pulse rounded-md bg-muted" />
            <div className="h-9 w-[150px] animate-pulse rounded-md bg-muted" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <StyleCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full">
        <div className="sticky top-0 z-40 bg-background pb-2">
          <CollectionNavigation collections={collections} />
        </div>

        <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-sidebar-accent bg-accent px-6 py-16 text-center">
          <h3 className="text-lg font-semibold text-sidebar-foreground">
            Unable to Load Outfits
          </h3>

          <p className="mt-2 max-w-md text-sm text-sidebar-foreground/60">
            {error.message ||
              "Something went wrong while loading the outfits."}
          </p>

          <Button
            className="mt-6"
            nativeButton={false}
            render={
              <Link href="/collections">
                Back to Collections
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const totalPages =
    data?.pagination?.totalPages ?? 1;

  return (
    <div className="w-full">
      <div className="sticky top-0 z-40 bg-background pb-2">
        <CollectionNavigation collections={collections} />

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">
              {data?.count ?? styles.length}{" "}
              {(data?.count ?? styles.length) === 1
                ? "Look"
                : "Looks"}
            </Badge>

            {isValidating && !isLoading && (
              <span className="text-xs text-muted-foreground">
                Updating...
              </span>
            )}
          </div>

          <Select
            value={sortBy}
            onValueChange={(value) =>
              setSortBy(value as SortOption)
            }
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="featured">
                Featured
              </SelectItem>
              <SelectItem value="newest">
                Newest
              </SelectItem>
              <SelectItem value="price-low">
                Price: Low to High
              </SelectItem>
              <SelectItem value="price-high">
                Price: High to Low
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {sortedStyles.length > 0 ? (
        <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {sortedStyles.map((style) => (
            <StyleCard
              key={style.id}
              style={style}
            />
          ))}
        </div>
      ) : (
        <EmptyState collectionSlug={collectionSlug} />
      )}

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-4">
          <Button
            disabled={page <= 1}
            nativeButton={false}
            render={
              <Link
                href={buildPageUrl(
                  Math.max(1, page - 1)
                )}
              >
                Previous
              </Link>
            }
          />

          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>

          <Button
            disabled={page >= totalPages}
            nativeButton={false}
            render={
              <Link
                href={buildPageUrl(
                  Math.min(totalPages, page + 1)
                )}
              >
                Next
              </Link>
            }
          />
        </div>
      )}

      <div className="mb-10 mt-15 md:mt-15" />
    </div>
  );
}

function EmptyState({
  collectionSlug,
}: {
  collectionSlug?: string;
}) {
  return (
    <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-sidebar-accent bg-accent px-6 py-16 text-center">
      <h3 className="text-lg font-semibold text-sidebar-foreground">
        No Outfits Found
      </h3>

      <p className="mt-2 max-w-md text-sm text-sidebar-foreground/60">
        {collectionSlug
          ? "There are no outfits available in this collection at the moment."
          : "There are no outfits available at the moment."}
      </p>

      <Button
        nativeButton={false}
        className="mt-6"
        render={
          <Link href="/styles?page=1">
            View All Outfits
          </Link>
        }
      />
    </div>
  );
}

function StyleCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] w-full rounded-md bg-muted" />

      <div className="mt-3 space-y-2">
        <div className="h-4 w-3/4 rounded bg-muted" />
        <div className="h-3 w-1/2 rounded bg-muted" />
      </div>
    </div>
  );
}
