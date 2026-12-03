"use client";

import { StyleItem } from "@/types/style";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "./ui/badge";

export interface StyleCardProps {
  style: StyleItem;
}

export default function StyleCard({
  style,
}: StyleCardProps) {
  /*
   * The API can return:
   *
   * featuredImage: string | null
   * images: StyleImage[]
   *
   * Use the featured image first and fall back to the
   * first outfit image.
   */
  const primaryImage =
    style.featuredImage ||
    style.images?.[0]?.url ||
    "/images/placeholder.jpg";

  /*
   * Use the second image for the hover state when
   * available. Otherwise use the primary image.
   */
  const hoverImage =
    style.images?.[1]?.url ||
    style.images?.[0]?.url ||
    style.featuredImage ||
    "/images/placeholder.jpg";

  /*
   * The updated API returns:
   *
   * collection: {
   *   id,
   *   name,
   *   slug,
   *   coverImage
   * } | null
   */
  const collectionName =
    style.collection?.name || "Outfit";

  /*
   * The updated API returns products as:
   *
   * {
   *   sortOrder: number;
   *   product: {...}
   * }
   */
  const productCount = style.products?.length ?? 0;

  return (
    <Link
      href={`/style/${style.slug}`}
      className="group block w-full"
    >
      {/* ------------------------------------------------------------------ */}
      {/* IMAGE                                                               */}
      {/* ------------------------------------------------------------------ */}

      <div className="relative aspect-[3/5] overflow-hidden bg-neutral-100">
        {/* Primary Image */}

        <Image
          src={primaryImage}
          alt={style.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-0"
        />

        {/* Hover Image */}

        <Image
          src={hoverImage}
          alt={`${style.name} alternate view`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="scale-105 object-cover opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* CONTENT                                                             */}
      {/* ------------------------------------------------------------------ */}

      <div className="mt-4 space-y-1">
        <div className="flex items-center justify-between gap-3 lg:pr-4">
          <h3 className="line-clamp-2 text-sm font-medium uppercase text-sidebar-foreground">
            {style.name}
          </h3>

          <Badge
            variant="outline"
            className="hidden shrink-0 capitalize md:block"
          >
            {productCount}{" "}
            {productCount === 1 ? "item" : "items"}
          </Badge>
        </div>

        <p className="text-sm font-light capitalize text-neutral-400">
          {collectionName}
        </p>
      </div>
    </Link>
  );
}