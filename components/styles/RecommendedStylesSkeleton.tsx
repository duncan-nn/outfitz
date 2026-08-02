export default function RecommendedStylesSkeleton() {
  return (
    <div className="mt-20 md:mt-26">
      <div className="mb-6 h-8 w-56 animate-pulse rounded bg-muted" />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="aspect-[3/4] animate-pulse rounded-lg bg-muted"
          />
        ))}
      </div>
    </div>
  );
}