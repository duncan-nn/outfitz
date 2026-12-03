"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { StyleItem } from "@/types/style";
import StyleGallery from "./StyleGallery";
import MobileStyleGallery from "./MobileStyleGallery";
import StyleInfo from "./StyleInfo";

interface StyleDetailProps {
  style: StyleItem;
}

export default function StyleDetail({
  style,
}: StyleDetailProps) {
  return (
    <section className="w-full">
      <div className="md:grid lg:grid-cols-[1fr_420px]">

        {/* LEFT */}
        <div className="hidden pl-4 md:block md:pl-6 lg:pl-10">
          <StyleGallery images={style.images} />
        </div>

        {/* MOBILE GALLERY */}
        <div className="md:hidden">
          <MobileStyleGallery images={style.images} />
        </div>

        {/* RIGHT */}
        <aside className="mt-5 pl-4 pr-4 md:mt-5 md:pl-6 md:pr-6 lg:pl-10 lg:pr-10">
          <ScrollArea className="lg:sticky lg:top-0">
            <StyleInfo style={style} />
          </ScrollArea>
        </aside>
      </div>
    </section>
  );
}