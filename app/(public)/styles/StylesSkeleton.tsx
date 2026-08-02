// app/styles/page.tsx

export default function StylesSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="animate-pulse">
          {/* Small top text */}
          <div className="mb-4 h-3 w-20 rounded bg-gray-200" />

          {/* Hero Image */}
          <div className="h-80 w-full rounded-lg bg-gray-200 sm:h-72 lg:h-80" />

          {/* Title */}
          <div className="mt-6 h-5 w-2/3 rounded bg-gray-200" />

          {/* Description */}
          <div className="mt-3 space-y-2">
            <div className="h-3 w-full rounded bg-gray-200" />
            <div className="h-3 w-5/6 rounded bg-gray-200" />
          </div>

          {/* Divider */}
          <div className="my-6 h-px w-full bg-gray-200" />

          {/* Style Cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <div className="aspect-[3/4] rounded-md bg-gray-200" />
                <div className="h-3 w-3/4 rounded bg-gray-200" />
                <div className="h-3 w-1/2 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}