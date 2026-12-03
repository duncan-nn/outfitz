export default function CollectionHero() {
  return (
    <section className="w-full bg-[#F0ECE9] px-5 py-16 text-neutral-950 sm:px-8 sm:py-20 lg:px-[7%] lg:py-28">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start gap-7 md:flex-row md:items-end md:gap-10 lg:gap-12">
        <div className="shrink-0">
          <span className="text-[9px] font-normal uppercase tracking-[0.2em] text-neutral-700 sm:text-[10px]">
            <span className="hidden md:inline">Collections</span>
            <span className="md:hidden">Collection</span>
          </span>

          <h1 className="mt-3 text-[2.6rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[2.75rem]">
            Latest
            <br />
            Collections
          </h1>
        </div>

        <div
          aria-hidden="true"
          className="h-px w-full bg-neutral-950 md:flex-1 md:translate-y-[-1.1rem] md:h-[3px]"
        />
      </div>
    </section>
  );
}
