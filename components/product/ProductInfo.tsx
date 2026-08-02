import React, { useState } from 'react'
import { ChevronDown, Tag, Truck } from 'lucide-react'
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
import { ProductItem } from '@/types/product'
import { calculateDiscount } from '@/lib/utils'
import { useAppDispatch } from '@/lib/hooks'
import { addToCart } from '@/lib/features/cart/cartSlice'
import { toast } from 'sonner'
import ProductColors from '../ProductColors'
import ProductSizes from '../ProductSizes'
import QuantitySelector from '../QuantitySelector'
import { Button } from '../ui/button'
import { Separator } from '../ui/separator'

interface ProductInfoProps {
  product : ProductItem;
}
export default function ProductInfo({product}: ProductInfoProps) {
  const currency = process.env.CURRENCY_SYMBOL || '₦';
  const discount = calculateDiscount(product.price, product.percentageDiscount);

  const dispatch = useAppDispatch();

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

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

    dispatch(
      addToCart({
        productId: product.id,
        sku: product.sku,
        slug: product.slug,
        category: product.category,
        name: product.name,
        color: selectedColor.name,
        size: selectedSize.name,

        quantity,

        price: product.price,
        percentageDiscount: product.percentageDiscount,

        featuredImage: product.featuredImage,
      })
    );
    toast.success("Item is added to your bag", { position: "top-center" })
  };

  return (
    <div className='w-full'>
      <h5 className='text-sm capitalize text-sidebar-foreground/40'>{product.category}</h5>
      <h1 className='text-3xl md:text-5xl font-bold text-sidebar-foreground mt-2 capitalize'>{product.name}</h1>
      

      {
        product.percentageDiscount > 0 ? (
          <div className='flex items-end gap-5 text-sm mt-5'>
            <h3 className="text-2xl font-medium text-sidebar-foreground">{currency}{discount.discountedPrice.toLocaleString()}</h3>
            <h4 className="text-xl text-sidebar-foreground/40 line-through">{currency}{discount.originalPrice.toLocaleString()}</h4>
          </div>
        ) : (
          <div className='flex items-end gap-5 text-sm mt-5'>
            <h3 className="text-2xl font-medium text-sidebar-foreground">{currency} {product.price.toLocaleString()}</h3>
          </div>
        )
      }
      


        {product.percentageDiscount > 0 && (
          <div className='flex items-center gap-2 text-md text-emerald-600 mt-5'>
            <Tag size={16} />
            <span>Save %{product.percentageDiscount} right now</span>
          </div>
        )}



      <div className='mt-5'>
        <p className='text-sm text-sidebar-foreground/60'>{product.shortDescription}</p>
      </div>

      <div className='mt-10'>
      <ProductColors
        colors={product.colors}
        onChange={(color) => setSelectedColor(color)}
      />
      </div>

      <div className='mt-10'>
        <ProductSizes
          sizes={product.sizes}
          onChange={(size) => setSelectedSize(size)}
        />
      </div>
      <div className='mt-10 mb-15'>

        <h3 className="text-xs uppercase tracking-wider text-sidebar-foreground/60">
          Quantity
        </h3>

        <div className='mt-2 flex items-center gap-4'>
          <QuantitySelector
            onChange={(quantity) => setQuantity(quantity)}
          />

          <Button
            className="h-12 flex-1"
            onClick={handleAddToCart}>
              Add To Bag
          </Button>
        </div>

      </div>

      <Separator />
      
      <div className="mt-15">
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




    </div>
  )
}
