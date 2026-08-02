"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { StyleItem } from "@/types/style";
import { ProductItem } from "@/types/product";
import StyleGallery from "./StyleGallery";
import MobileStyleGallery from "./MobileStyleGallery";
import ProductDescription from "../product/ProductDescription";
import StyleInfo from "./StyleInfo";

interface StyleDetailProps {
  style : StyleItem;
  associatedProducts: ProductItem[];
}

export default function StyleDetail({style, associatedProducts}: StyleDetailProps) {
  return (
    <section className="w-full">

      <div className="md:grid lg:grid-cols-[1fr_420px]">

        {/* LEFT */}
        <div className="hidden md:block pl-4 md:pl-6 lg:pl-10">
            <StyleGallery
                images={style.images}
            />
        </div>

        <div className="md:hidden">
            <MobileStyleGallery
                images={style.images}
            />
        </div>

        {/* RIGHT */}

        <aside className="mt-5 md:mt-5 pl-4 md:pl-6 lg:pl-10 pr-4 md:pr-6 lg:pr-10">
          <ScrollArea className="lg:sticky lg:top-0">
            <StyleInfo 
            style={style}
            associatedProducts={associatedProducts} />
          </ScrollArea>
        </aside>

      </div>

      {/* Description */}
        {/* <div className="md:grid lg:grid-cols-[1fr_420px] mt-10 md:mt-10">
            <ProductDescription />
        </div> */}

    </section>
  );
}