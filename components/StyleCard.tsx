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
  return (
    <Link
      href={`/style/${style.slug}`}
      className="group block w-full"
    >
      {/* IMAGE */}

      <div className="relative aspect-[3/5] overflow-hidden bg-neutral-100">

        {/* Default Image */}

        <Image
          src={style.featuredImage}
          alt={style.name}
          fill
          sizes="(max-width:768px) 50vw, 25vw"
          className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-0"
        />

        {/* Hover Image */}

        <Image
          src={style.images[1] ? style.images[1].url : style.images[0].url}
          alt={style.name}
          fill
          sizes="(max-width:768px) 50vw, 25vw"
          className="object-cover opacity-0 scale-105 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
        />
      </div>

      {/* CONTENT */}

      <div className="mt-4 space-y-1">

        <div className="flex items-center justify-between gap-3 lg:pr-4">
            <h3 className="line-clamp-2 font-medium text-sm text-sidebar-foreground uppercase">
                {style.name}
            </h3>
            <Badge variant="outline" className="capitalize hidden md:block">
              {/* <span className="text-sm text-emerald-600 capitalize"> */}
                  {style.products.length} items
              {/* </span> */}
            </Badge>
        </div>

        <p className="text-neutral-400 text-sm font-light capitalize">
          {style.collection}
        </p>

      </div>
    </Link>
  );
}