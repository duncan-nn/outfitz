"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type CollectionHeaderProps = {
  title: string;
  description: string;
  image: string;
};

export default function CollectionHeader({
  title,
  description,
  image,
}: CollectionHeaderProps) {
  return (
    <section className="overflow-hidden bg-background w-full">
      {/* Top Section */}

      <div className="grid grid-cols-1 lg:grid-cols-2 bg-accent">
        {/* Title */}

        <div className="flex items-center justify-center px-4 py-14 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h1 className="max-w-sm text-center text-4xl font-semibold capitalize leading-[0.92] tracking-[-0.03em] text-sidebar-foreground md:text-6xl">
              {title}
            </h1>
          </motion.div>
        </div>

        {/* Image */}

        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
          <Image
            src={image}
            alt={title}
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>

      {/* Description */}

      <div className="py-8 lg:px-10 lg:py-10">
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.3,
            duration: 0.7,
          }}
          className="text-sm leading-7 text-sidebar-foreground"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}