"use client"

import { useMemo, useState } from 'react'

// import {
//   Pagination,
//   PaginationContent,
//   PaginationEllipsis,
//   PaginationItem,
//   PaginationLink,
//   PaginationNext,
//   PaginationPrevious,
// } from "@/components/ui/pagination"

import CategoryNavigation from '@/components/category-navigation/CategoryNavigation'

//import * as Select from '@/components/ui/select'
import ProductCard from '@/components/ProductCard'
import { ProductItem, SubCategory } from '@/types/product'
import { ProductSortOption, sortProducts } from '@/lib/products'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'


interface ProductGridProps {
    subCategories: SubCategory[];
    products: ProductItem[];
}

export default function ProductGrid({subCategories, products}: ProductGridProps) {
    const [sortBy, setSortBy] = useState<ProductSortOption>("Newest");
  

    const sortedProducts = useMemo(() => {
        return sortProducts(products, sortBy);
    }, [products, sortBy]);

    return (
        <div className="w-full">
            <div className='sticky top-0 z-40 bg-background pb-2 mt-8'>
                <CategoryNavigation subCategories={subCategories} />
                <div className='flex items-center justify-between mt-2'>
                    <div className='font-light text-sm'>
                    <Badge variant="secondary">{products.length} {products.length > 1 ? "items" : "item"}</Badge>
                    </div>
                    <div>
                        <Select
                        value={sortBy}
                        onValueChange={(value) => setSortBy(value as ProductSortOption)}
                        >
                        <SelectTrigger className="w-[220px]">
                            <SelectValue placeholder="Sort By" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="Newest">
                            Newest
                            </SelectItem>

                            <SelectItem value="Price Low To High">
                            Price: Low to High
                            </SelectItem>

                            <SelectItem value="Price High To Low">
                            Price: High to Low
                            </SelectItem>
                        </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
            {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 mt-5 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
                {sortedProducts.map((item) => (
                    <ProductCard
                        key={item.id}
                        product={item}
                    />
                ))}
            </div>
            ) : (
                <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-sidebar-accent bg-accent px-6 py-16 text-center">
                    <h3 className="text-lg font-semibold text-sidebar-foreground">
                    No Results Found
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-sidebar-foreground/60">
                    We couldn't find any products matching your current filters. Try adjusting your search or browse another category.
                    </p>
                    <Button  nativeButton={false} className="mt-6" render={
                        <Link href="/shop">Continue Shopping</Link>
                    }/>
                </div>
            )}
            {/* <div className='mt-15 md:mt-15 mb-10'>
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                        <PaginationPrevious href="/shop" />
                        </PaginationItem>
                        <PaginationItem>
                        <PaginationLink href="/shop">1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                        <PaginationLink href="/shop" isActive>
                            2
                        </PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                        <PaginationLink href="/shop">3</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                        <PaginationEllipsis />
                        </PaginationItem>
                        <PaginationItem>
                        <PaginationNext href="/shop" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>   */}
        </div>
    )
}