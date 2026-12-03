import Image from "next/image";
import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="relative isolate min-h-svh w-full overflow-hidden bg-[#26383B]">
      {/* Full-screen background image aligned to the top */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/home/bg-004.jpg"
          alt="Model wearing contemporary men's fashion"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top md:object-center"
        />
      </div>

      {/* Overlay for text contrast */}
      <div className="absolute inset-0 -z-10 bg-black/20" />

      {/* Hero content */}
      <div className="relative flex min-h-svh w-full items-center justify-center px-5 text-white">
        {/* Vertically and horizontally centered text */}
        <div className="mx-auto w-full max-w-5xl text-center">
          <h1 className="text-xl font-semibold uppercase leading-tight tracking-[0.2em] sm:text-2xl md:text-3xl md:tracking-[0.24em] lg:text-4xl">
            Style, Combined.
          </h1>

          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed tracking-wide sm:text-lg md:text-xl">
            Contemporary menswear, curated
            <br className="hidden sm:block" /> into looks that work.
          </p>
        </div>

        {/* CTA buttons anchored to the bottom */}
        <div className="absolute bottom-10 left-1/2 flex w-[calc(100%-2.5rem)] max-w-[280px] -translate-x-1/2 flex-col gap-5 sm:bottom-12 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 md:bottom-16">
          <Link
            href="/styles"
            className="flex min-h-[60px] w-full items-center justify-center bg-black px-8 text-sm font-medium uppercase tracking-wide text-white transition-colors duration-300 hover:bg-white hover:text-black sm:min-h-12 sm:w-auto sm:min-w-[164px]"
          >
            Shop the Look
          </Link>

          <Link
            href="/shop"
            className="flex min-h-[60px] w-full items-center justify-center border border-white bg-transparent px-8 text-sm font-medium uppercase tracking-wide text-white transition-colors duration-300 hover:bg-white hover:text-black sm:min-h-12 sm:w-auto sm:min-w-[164px]"
          >
            Explore Now
          </Link>
        </div>
      </div>
    </section>
  );
}