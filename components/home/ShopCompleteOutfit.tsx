import OutfitCollage from "./OutfitCollage";
import { buttonVariants } from "../ui/button";

export default function ShopCompleteOutfits() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:py-20">
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        {/* Left Content */}
        <div className="flex flex-col justify-center mb-8 md:mb-0">
          <h2 className="text-4xl md:text-5xl font-bold text-sidebar-foreground">
            Shop
            <br />
            Complete
            <br />
            Outfits
          </h2>

          <p className="mt-8 text-md text-sidebar-foreground/60">
            Explore perfectly styled looks with matching tops, bottoms,
            shoes, and accessories—all carefully curated so you can shop an
            entire outfit in just a few clicks.
          </p>
          {/* <Link href="/styles" className="px-2 py-3">
              Shop Outfits
          </Link> */}
            <a
                href="/styles"
                className={`mt-5 w-fit ${buttonVariants({ size: "lg" })}`}
            >
                Shop Outfits
            </a>
        </div>

        {/* Right Images */}
        <OutfitCollage />
      </div>
    </section>
  );
}