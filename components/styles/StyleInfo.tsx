"use client";

import * as React from "react";
import Image from "next/image";
import { ShoppingBag, X } from "lucide-react";
import { useDispatch } from "react-redux";

import type { ProductColor, ProductSize } from "@/types/product";
import type { StyleItem, StyleProduct } from "@/types/style";

import StyleProductSizes from "@/components/StyleProductSizes";
import StyleProductColors from "@/components/StyleProductColors";
import QuantitySelector from "@/components/QuantitySelector";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { SidebarProductItem } from "../SidebarProductItem";

type StyleInfoProps = {
  style: StyleItem;
};

export default function StyleInfo({ style }: StyleInfoProps) {
  const dispatch = useDispatch();

  /**
   * Products belonging to this outfit.
   *
   * The API returns:
   *
   * style.products = [
   *   {
   *     sortOrder,
   *     product: StyleProduct
   *   }
   * ]
   */
  const associatedProducts = React.useMemo<StyleProduct[]>(() => {
    return style.products?.map((item) => item.product) ?? [];
  }, [style.products]);

  const [selectedItem, setSelectedItem] =
    React.useState<StyleProduct | null>(null);

  const [dialogOpen, setDialogOpen] = React.useState(false);

  const [quantity, setQuantity] = React.useState(1);

  const [selectedColor, setSelectedColor] =
    React.useState<ProductColor | null>(null);

  const [selectedSize, setSelectedSize] =
    React.useState<ProductSize | null>(null);

  /**
   * Open the product selection dialog.
   */
  const handleItemClick = (item: StyleProduct) => {
    setSelectedItem(item);

    /**
     * Select the first available color and size.
     */
    setSelectedColor(item.colors?.[0] ?? null);
    setSelectedSize(item.sizes?.[0] ?? null);

    setQuantity(1);

    setDialogOpen(true);
  };

  /**
   * Close dialog and reset selection state.
   */
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedItem(null);
    setSelectedColor(null);
    setSelectedSize(null);
    setQuantity(1);
  };

  /**
   * Find the variant matching the selected
   * color and size.
   */
  const getSelectedVariant = React.useMemo(() => {
    if (!selectedItem) return null;

    /**
     * If there are no variants, there is nothing
     * to match.
     */
    if (!selectedItem.variants?.length) {
      return null;
    }

    return (
      selectedItem.variants.find((variant) => {
        const colorMatches = selectedColor
          ? variant.color?.id === selectedColor.id
          : true;

        const sizeMatches = selectedSize
          ? variant.size?.id === selectedSize.id
          : true;

        return colorMatches && sizeMatches;
      }) ?? null
    );
  }, [selectedItem, selectedColor, selectedSize]);

  /**
   * Add the selected product/variant to cart.
   */
  const handleAddToCart = () => {
    if (!selectedItem) return;

    const variant = getSelectedVariant;

    /**
     * When the product has variants, a valid variant
     * must be selected.
     */
    if (selectedItem.variants.length > 0 && !variant) {
      return;
    }

    /**
     * Use the selected variant when available.
     *
     * The API already calculates the product-level
     * price, but when a user chooses a specific
     * variant we use that variant's price.
     */
    const originalPrice = variant
      ? Number(variant.price)
      : Number(selectedItem.price);

    const percentageDiscount = variant
      ? Number(variant.percentageDiscount)
      : Number(selectedItem.discount);

    const finalPrice =
      percentageDiscount > 0
        ? originalPrice -
          (originalPrice * percentageDiscount) / 100
        : originalPrice;

    /**
     * Don't allow an out-of-stock variant to be
     * added to cart.
     */
    if (variant && variant.stock <= 0) {
      return;
    }

    if (!variant && !selectedItem.inStock) {
      return;
    }

    window.open(
      `/product/${encodeURIComponent(selectedItem.slug)}`,
      "_blank",
      "noopener,noreferrer"
    );

    handleCloseDialog();
  };

  const productCount = associatedProducts.length;

  /**
   * Pricing displayed inside the product dialog.
   *
   * The outfit API already provides these calculated
   * values at product level.
   */
  const selectedPrice = selectedItem
    ? Number(selectedItem.price)
    : 0;

  const selectedDiscount = selectedItem
    ? Number(selectedItem.discount)
    : 0;

  const selectedOldPrice =
    selectedItem?.oldPrice != null
      ? Number(selectedItem.oldPrice)
      : null;

  const selectedFinalPrice =
    getSelectedVariant
      ? Number(getSelectedVariant.price) *
        (1 -
          Number(getSelectedVariant.percentageDiscount) /
            100)
      : selectedPrice;

  const selectedVariantDiscount = getSelectedVariant
    ? Number(getSelectedVariant.percentageDiscount)
    : selectedDiscount;

  const displayedOldPrice =
    getSelectedVariant &&
    selectedVariantDiscount > 0
      ? Number(getSelectedVariant.price)
      : selectedOldPrice;

  return (
    <>
      <div className="flex flex-col gap-8">
        {/* ============================================================
            OUTFIT INFORMATION
        ============================================================ */}

        <div className="space-y-4">
          {/* Collection */}
          {style.collection?.name && (
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {style.collection.name}
            </p>
          )}

          {/* Outfit name */}
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl capitalize">
            {style.name}
          </h1>

          {/* Short description */}
          {style.shortDescription && (
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground md:text-base">
              {style.shortDescription}
            </p>
          )}

          {/* Product count */}
          <p className="text-sm text-muted-foreground">
            {productCount}{" "}
            {productCount === 1 ? "item" : "items"} in
            this outfit
          </p>
        </div>

        {/* ============================================================
            LONG DESCRIPTION
        ============================================================ */}

        {style.longDescription && (
          <div className="max-w-2xl">
            <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
              {style.longDescription}
            </p>
          </div>
        )}

        {/* ============================================================
            ASSOCIATED PRODUCTS
        ============================================================ */}

        {associatedProducts.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">
                Shop this look
              </h2>

              <span className="text-sm text-muted-foreground">
                {productCount}{" "}
                {productCount === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="space-y-3">
              {associatedProducts.map((product) => (
                <SidebarProductItem
                  key={product.id}
                  item={product}
                  onClick={() => handleItemClick(product)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
{/* ================================================================
    PRODUCT SELECTION DIALOG
================================================================ */}

<Dialog
  open={dialogOpen}
  onOpenChange={(open) => {
    if (!open) {
      handleCloseDialog();
    } else {
      setDialogOpen(true);
    }
  }}
>
  <DialogContent
    className="
      w-[calc(100%-32px)]
      max-w-[532px]
      overflow-hidden
      rounded-[24px]
      border-0
      bg-background
      p-0
      shadow-2xl
    "
  >
    {selectedItem && (
      <div className="relative">
        {/* ============================================================
            CLOSE BUTTON
        ============================================================ */}

        <button
          type="button"
          onClick={handleCloseDialog}
          aria-label="Close"
          className="
            absolute
            right-5
            top-5
            z-20
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-full
            bg-white
            text-neutral-400
            shadow-sm
            transition-colors
            hover:bg-neutral-100
            hover:text-neutral-700
          "
        >
          <X
            className="h-[18px] w-[18px]"
            strokeWidth={2.5}
          />
        </button>

        {/* ============================================================
            PRODUCT IMAGE
        ============================================================ */}

        <div
          className="
            relative
            h-[315px]
            w-full
            overflow-hidden
            bg-[#f4f3ef]
          "
        >
          <Image
            src={
              selectedItem.featuredImage ??
              selectedItem.images?.[0]?.url ??
              "/images/placeholder.jpg"
            }
            alt={selectedItem.name}
            fill
            priority
            sizes="(max-width: 640px) calc(100vw - 32px), 532px"
            className="object-cover"
          />
        </div>

        {/* ============================================================
            PRODUCT INFORMATION
        ============================================================ */}

        <div className="px-7 pb-7 pt-7">
          {/* Product name */}

          <h2
            className="
              text-[25px]
              font-normal
              leading-tight
              tracking-[-0.02em]
              text-foreground
              capitalize
            "
          >
            {selectedItem.name}
          </h2>

          {/* Price */}

          <div className="mt-3 flex items-center gap-3">
            {/* Current price */}

            <span
              className="
                text-[17px]
                font-normal
                leading-none
                text-foreground
              "
            >
              ₦
              {selectedFinalPrice.toLocaleString(
                "en-NG",
                {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 2,
                }
              )}
            </span>

            {/* Old price */}

            {selectedItem.discount > 0 && (
                <span
                  className="
                    text-[12px]
                    leading-none
                    text-neutral-400
                    line-through
                  "
                >
                  ₦
                  {selectedItem.oldPrice?.toLocaleString(
                    "en-NG",
                    {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 2,
                    }
                  )}
                </span>
              )}

            {/* Discount */}

            {selectedItem.discount > 0 && (
              <span
                className="
                  rounded-full
                  bg-emerald-500
                  px-2.5
                  py-1
                  text-[11px]
                  font-medium
                  leading-none
                  text-white
                "
              >
                {selectedItem.discount}% off
              </span>
            )}
          </div>
        </div>

        {/* ============================================================
            FOOTER ACTIONS
        ============================================================ */}

        <div
          className="
            flex
            items-center
            justify-end
            gap-3
            border-t
            border-border
            px-6
            py-6
          "
        >
          {/* Cancel */}

          <button
            type="button"
            onClick={handleCloseDialog}
            className="
              h-9
              rounded-full
              border
              border-neutral-400
              bg-background
              px-4
              text-[13px]
              font-normal
              tracking-wide
              text-foreground
              transition-colors
              hover:bg-neutral-50
            "
          >
            Cancel
          </button>

          {/* Add To Cart */}

          <button
            type="button"
            disabled={
              !selectedItem.inStock ||
              (selectedItem.variants.length > 0 &&
                !getSelectedVariant) ||
              Boolean(
                getSelectedVariant &&
                  getSelectedVariant.stock <= 0
              )
            }
            onClick={handleAddToCart}
            className="
              h-9
              rounded-full
              bg-neutral-900
              px-5
              text-[13px]
              font-normal
              tracking-wide
              text-white
              transition-colors
              hover:bg-neutral-800
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {!selectedItem.inStock
              ? "Out of Stock"
              : getSelectedVariant &&
                  getSelectedVariant.stock <= 0
                ? "Out of Stock"
                : "Add To Cart"}
          </button>
        </div>
      </div>
    )}
  </DialogContent>
</Dialog>
    </>
  );
}