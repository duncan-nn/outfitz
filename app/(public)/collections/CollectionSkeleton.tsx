// app/collections/page.tsx

export default function CollectionsSkeleton() {
  return (
    <main className="min-h-screen bg-white animate-pulse">
      {/* Full-width Hero */}
      <section className="h-[45vh] min-h-[280px] w-full bg-gray-200 sm:h-[55vh] lg:h-[420px]" />

      {/* Content */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-6 h-5 w-48 rounded bg-gray-200" />

        {/* Collections Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index}>
              {/* Image */}
              <div className="aspect-square w-full rounded-md bg-gray-200" />

              {/* Title */}
              <div className="mt-4 h-4 w-3/4 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}