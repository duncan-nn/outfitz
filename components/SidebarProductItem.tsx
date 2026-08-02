import { calculateDiscount } from "@/lib/utils";
import { ProductItem } from "@/types/product";
import { Plus } from "lucide-react";
import Image from "next/image";


type SidebarProductItemProps = {
  item: ProductItem;
  onClick?: (item: ProductItem) => void;
};

export function SidebarProductItem({
  item,
  onClick,
}: SidebarProductItemProps) {

  const discount = calculateDiscount(item.price, item.percentageDiscount);
  const currency = process.env.CURRENCY_SYMBOL || '₦';

  return (
    <button
      key={item.id}
      type="button"
      onClick={() => onClick?.(item)}
      className="flex w-full mb-2 items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-muted"
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
        <Image
          src={item.featuredImage}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-medium text-sidebar-foreground">{item.name}</h3>

        {
          item.percentageDiscount > 0 ? (
            <div className="flex gap-2 items-center mt-1 text-sm">
              <span className="text-sm text-emerald-600">
                {currency}{discount.discountedPrice.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                {currency}{discount.originalPrice.toLocaleString()}
              </span>
            </div>

          ) : (
            <div className="flex gap-2 items-center mt-1 text-sm">
              <span className="text-sm text-emerald-600">
                {currency}{item.price.toLocaleString()}
              </span>
            </div>
          )
        }

        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <span>{item.colors.length} Colors</span>
          <span>•</span>
          <span>{item.sizes.length} Sizes</span>
        </div>
      </div>

      <Plus className="h-4 w-4 text-muted-foreground" />
    </button>
  );
}
