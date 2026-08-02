import { CollectionItem } from "@/types/collection";
import { StyleItem } from "@/types/style";
// import {
//   Pagination,
//   PaginationContent,
//   PaginationEllipsis,
//   PaginationItem,
//   PaginationLink,
//   PaginationNext,
//   PaginationPrevious,
// } from "@/components/ui/pagination"
import CollectionNavigation from "@/components/category-navigation/CollectionNavigation";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import StyleCard from '@/components/StyleCard'
import { Button } from "@/components/ui/button";
import Link from "next/link";


interface StylesGridProps {
    collections: CollectionItem[];
    styles: StyleItem[];
}

export default function StylesGrid({collections, styles}: StylesGridProps) {

    return (
        <div className="w-full">
            <div className='sticky top-0 z-40 bg-background pb-2'>
                <CollectionNavigation collections={collections} />
                <div className='flex items-center justify-between mt-2'>
                    <Badge variant="secondary">{styles.length} {styles.length > 1 ? "Looks" : "Look"}</Badge>
                    <div>
                        <Select defaultValue="featured">
                            <SelectTrigger className="w-[150px]">
                                <SelectValue placeholder="Sort By" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="featured">Featured</SelectItem>
                                <SelectItem value="newest">Newest</SelectItem>
                                <SelectItem value="price-low">
                                    Price: Low to High
                                </SelectItem>
                                <SelectItem value="price-high">
                                    Price: High to Low
                                </SelectItem>
                                <SelectItem value="rating">
                                    Highest Rated
                                </SelectItem>
                                <SelectItem value="popular">
                                    Most Popular
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
            {styles.length > 0 ? (
                <div className='grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4 mt-5'>
                    {
                        styles.map((item) => (
                            <StyleCard
                                key={item.id}
                                style={item}
                            />
                        ))
                    }
                </div>
            ) : (
                <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-sidebar-accent bg-accent px-6 py-16 text-center">
                    <h3 className="text-lg font-semibold text-sidebar-foreground">
                    No Outfits Found
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-sidebar-foreground/60">
                    There are no outfits available in this collection at the moment. Explore our other collections or browse all available outfits.
                    </p>
                    <Button  nativeButton={false} className="mt-6" render={
                        <Link href="/collections">View All Outfits</Link>
                    }/>
                </div>
            )}
            <div className='mt-15 md:mt-15 mb-10'>
                {/* <Pagination>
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
                </Pagination> */}
            </div>
        </div>
    )

}