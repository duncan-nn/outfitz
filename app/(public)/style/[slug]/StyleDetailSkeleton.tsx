// components/StyleDetailSkeleton.tsx

import { Skeleton } from "@/components/ui/skeleton";

export default function StyleDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* ===========================
            LEFT COLUMN
        =========================== */}
        <div className="lg:col-span-8">
          {/* Mobile */}
          <div className="lg:hidden">
            {/* Hero Image */}
            <Skeleton className="aspect-square w-full rounded-lg" />

            {/* Style Items */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="aspect-square rounded-md"
                />
              ))}
            </div>
          </div>

          {/* Desktop */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-4">
            <Skeleton className="aspect-[3/4] rounded-lg" />
            <Skeleton className="aspect-[3/4] rounded-lg" />
          </div>
        </div>

        {/* ===========================
            RIGHT COLUMN
        =========================== */}
        <div className="space-y-5 lg:col-span-4">
          {/* Collection */}
          <Skeleton className="h-4 w-24" />

          {/* Style Name */}
          <Skeleton className="h-8 w-4/5" />

          {/* Description */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-9/12" />
          </div>

          {/* Outfit Cards */}
          <div className="space-y-3 pt-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-14 w-full rounded-md"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}