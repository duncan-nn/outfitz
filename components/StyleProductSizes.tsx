"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import { ProductSize } from "@/types/product";
import { Badge } from "./ui/badge";

// export interface ProductSize {
//   id: string;
//   label: string;
//   available: boolean;
// }

interface ProductSizesProps {
  sizes: ProductSize[];
  defaultSize?: string;
  onChange?: (size: ProductSize) => void;
}

export default function StyleProductSizes({
  sizes,
  defaultSize,
  onChange,
}: ProductSizesProps) {
  const [selected, setSelected] = useState(defaultSize ?? "");

  useEffect(() => {
    if (defaultSize) {
      setSelected(defaultSize);
    }else if (!selected && sizes.length) {
      setSelected(sizes[0].id);
    }
  }, [defaultSize, sizes]);

  const handleChange = (value: string) => {
    setSelected(value);

    const size = sizes.find((s) => s.id === value);

    if (size) {
      onChange?.(size);
    }
  };

  const selectedSize = sizes.find(
    (size) => size.id === selected
  );

  return (
    <div className="space-y-3">
      {/* Header */}

      <div className="flex items-center justify-between">
        <h3 className="text-sm uppercase tracking-wider text-muted-foreground">
          Size
        </h3>

        <span className="text-sm font-medium capitalize">
          <Badge variant="secondary">{selectedSize?.name ?? "--"}</Badge>
        </span>
      </div>

      {/* Sizes */}

      <RadioGroup
        value={selected}
        onValueChange={handleChange}
        className="flex flex-wrap gap-2"
      >
        {sizes.map((size) => (
          <label
            key={size.id}
            className={cn(
              "relative flex h-7 min-w-4 cursor-pointer items-center justify-center rounded-md border px-4 text-sm font-medium transition-all",
              selected === size.id
                ? "border-black bg-black text-white"
                : "border-border hover:border-black",
            //   !size.available &&
            //     "cursor-not-allowed opacity-40"
            )}
          >
            <RadioGroupItem
              value={size.id}
            //   disabled={!size.available}
              className="absolute inset-0 opacity-0 uppercase"
            />

            {size.label}
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}