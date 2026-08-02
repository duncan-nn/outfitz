"use client"

import React, { useState } from 'react'
import { ChevronDown, ChevronRight, Tag, Truck, Plus, Currency } from 'lucide-react'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ProductColor, ProductItem, ProductSize } from '@/types/product'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog'
import Image from "next/image";
import { StyleItem } from '@/types/style'
import { calculateDiscount } from '@/lib/utils'
import { addToCart } from '@/lib/features/cart/cartSlice'
import { useAppDispatch } from '@/lib/hooks'
import { toast } from 'sonner'
import { SidebarProductItem } from '../SidebarProductItem'
import { Button } from '../ui/button'
import StyleProductSizes from '../StyleProductSizes'
import StyleProductColors from '../StyleProductColors'
import QuantitySelector from '../QuantitySelector'

const currency = process.env.CURRENCY_SYMBOL || '₦';

interface StyleInfoProps {
  style : StyleItem;
  associatedProducts: ProductItem[];
}
export default function StyleInfo({style, associatedProducts}: StyleInfoProps) {

  const [selectedItem, setSelectedItem] = useState<ProductItem | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [discount, setDiscount] = useState({
    originalPrice: 0,
    discountAmount: 0,
    discountedPrice: 0
  })
  
  const dispatch = useAppDispatch();
  // const discount = calculateDiscount(item.price, item.percentageDiscount);

    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
    const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  

  const handleItemClick = (item: ProductItem) => {
    setSelectedItem(item);
    setSelectedColor(item.colors[0])
    setSelectedSize(item.sizes[0])
    const discount = calculateDiscount(item.price, item.percentageDiscount);
    setDiscount(discount)
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    // Reset state
    setSelectedColor(null);
    setSelectedSize(null)
    setQuantity(1);

    // Any other logic
    console.log("Dialog closed");
  };

  const handleOpenChange = (open: boolean) => {
    setDialogOpen(open);

    if (!open) {
      handleDialogClose();
    }
  };

    const handleAddToCart = () => {
      // Validate selections
      if (!selectedColor) {
        alert("Please select a color.");
        return;
      }
  
      if (!selectedSize) {
        alert("Please select a size.");
        return;
      }
      console.log("Color: ",selectedColor ," Size: ", selectedSize," QTY: ", quantity )
  
      if (selectedItem) {
          dispatch(
            addToCart({
              productId: selectedItem.id,
              sku: selectedItem.sku,
              slug: selectedItem.slug,
              category: selectedItem.category,
              name: selectedItem.name,
              color: selectedColor.name,
              size: selectedSize.name,
      
              quantity:quantity,
      
              price: selectedItem.price,
              percentageDiscount: selectedItem.percentageDiscount,
      
              featuredImage: selectedItem.featuredImage,
            })
          );
          setDialogOpen(false)
          toast.success("Item is added to your bag", { position: "top-center" })
      }
    };

  return (
    <div className='w-full'>
      <h5 className='text-sm capitalize text-sidebar-foreground/40'>{style.collection}</h5>
      <h1 className='text-3xl md:text-5xl font-bold text-sidebar-foreground mt-2 uppercase'>{style.name}</h1>
      <div className='mt-5'>
        <p className='text-sm text-sidebar-foreground/60'>
          {style.shortDescription}
        </p>
      </div>
      <h3 className='text-md text-sidebar-foreground mt-5'>
        This style have {style.products.length} items
      </h3>


      <div className='mt-6'>
        {/* PRODUCT LIST */}
        {associatedProducts.length > 0 &&
          associatedProducts.map((item) => (
            <SidebarProductItem
              key={item.id}
              item={item}
              onClick={handleItemClick}
            />
          ))
        }
      </div>
      
      <div className='mt-15'>
        <div className=''>
           <Sheet>
            <SheetTrigger render={
              <button className='flex w-full items-start justify-between text-md text-sidebar-foreground/60 gap-2 cursor-pointer'>
                <span className='text-left'>Free standard delivery with membership</span>
                <div className='w-[20px]'><ChevronDown className='text-sidebar-foreground/60 size-6 shrink-0'/></div>
              </button>
              } />
            <SheetContent
            side="right">
              <SheetHeader>
                <SheetTitle>Free standard delivery with membership</SheetTitle>
                <SheetDescription>
                  Style should come with convenience.
                </SheetDescription>
              </SheetHeader>
              <div className="no-scrollbar overflow-y-auto px-4">
                  <p className="mb-2 leading-relaxed">
                    As an OUTFITZ Member, you'll receive free standard delivery on eligible 
                    orders, making it easier to refresh your wardrobe without paying extra for 
                    shipping.
                  </p>
                  <p className="mb-2 leading-relaxed">
                    Membership also gives you early access to selected collections, 
                    exclusive member offers, and a faster shopping experience.
                  </p>
              </div>
              <SheetFooter>
                <Button type="submit">Become a Member</Button>
                <SheetClose render={<Button variant="outline">Cancel</Button>} />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>

        <div className='mt-5'>
          <Sheet>
            <SheetTrigger render={
              <button className='flex w-full items-start justify-between text-md text-sidebar-foreground/60 gap-2 cursor-pointer'>
                <span className='text-left inline-block'>Free 30 day return</span>
                <div className='w-[20px]'><ChevronDown className='text-sidebar-foreground/60 size-6 shrink-0 '/></div>
              </button>
              } />
            <SheetContent
            side="right">
              <SheetHeader>
                <SheetTitle>Free 30 day return</SheetTitle>
                <SheetDescription>
                  Shop with Confidence.
                </SheetDescription>
              </SheetHeader>
              <div className="no-scrollbar overflow-y-auto px-4">
                  <p className="mb-2 leading-relaxed">
                    Finding the right fit should be effortless. If your purchase isn't quite 
                    right, you have 30 days to return eligible items for an exchange or refund.
                  </p>
                  <p className="mb-2 leading-relaxed">
                    Whether it's the size, fit, or style, we've made returns simple so you 
                    can shop with confidence.
                  </p>
              </div>
              <SheetFooter>
                <Button type="submit">Start a Return</Button>
                <SheetClose render={<Button variant="outline">Cancel</Button>} />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>

      </div>

      <Dialog open={dialogOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="lg:min-w-[500px]">
          {selectedItem && (
            <>
              <DialogHeader>
                {/* <DialogTitle>{selectedItem.name}</DialogTitle> */}
                <div className='flex w-full items-center justify-end gap-3 text-left'>
                  <div className="relative h-30 w-30 shrink-0 overflow-hidden bg-muted">
                    <Image
                      src={selectedItem.featuredImage}
                      alt={selectedItem.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-lg text-sidebar-foreground">{selectedItem.name}</h3>
                    <div className="flex gap-2 items-center mt-1">
                      <span className="text-sm text-sidebar-foreground">
                        {currency}{selectedItem.price.toLocaleString()}
                      </span>
                      {
                        selectedItem.percentageDiscount > 0 &&
                          <span className="text-sm text-sidebar-foreground/40 line-through">
                            {currency}{discount.discountedPrice.toLocaleString()}
                          </span>
                      }
                    </div>

                    {/* <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{selectedItem.colors.length} Colors</span>
                      <span>•</span>
                      <span>{selectedItem.sizes.length} Sizes</span>
                    </div> */}
                    {
                      selectedItem.percentageDiscount > 0 &&
                        <div className='flex items-center gap-2 text-md text-emerald-600 mt-5'>
                          <Tag size={16}/>
                          <span>Save %{selectedItem.percentageDiscount} right now</span>
                        </div>
                    }


                  </div>

                </div>
              </DialogHeader>
              <div className='mt-5'>
                <StyleProductSizes
                  sizes={selectedItem.sizes}
                  onChange={(size) => setSelectedSize(size)}
                />
              </div>

              <div className='mt-5'>
                  <StyleProductColors
                      colors={selectedItem.colors}
                      onChange={(color) => setSelectedColor(color)}
                  />
              </div>

              <div className='mt-10'>
                <h3 className="text-sm uppercase tracking-wider text-muted-foreground">
                Quantity
                </h3>

                <div className='mt-2 flex items-center gap-4'>
                  <QuantitySelector
                      onChange={(quantity) => setQuantity(quantity)}
                  />
                </div>
            </div>
              <DialogFooter>
                <DialogClose render={<Button className="h-12" variant="outline">Cancel</Button>} />
                <Button 
                  type="submit"
                  className="h-12"
                   onClick={handleAddToCart}
                  >
                  Add To Bag
                </Button>
            </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

    </div>
  )
}
