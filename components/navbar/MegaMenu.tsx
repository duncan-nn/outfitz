"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { navigation  } from "@/data/navigation";
import { useState } from "react";
import { Moon, Search, ShoppingBag, Sun, User } from "lucide-react";
import Image from "next/image";
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "../ui/badge";
import { useAppSelector } from "@/lib/hooks";
import { selectCartCount } from "@/lib/features/cart/cartSelectors";
import { collections } from "@/data/collection";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { useTheme } from "next-themes";
import { MobileNav } from "../mobile-menu-2/MobileNav";

import { categories, subCategories } from "@/data/categories";
import { SubCategory } from "@/types/product";

export function NavMenuShopPanel() {

    const groupedSubCategories = subCategories.reduce((acc, subCategory) => {
        if (!acc[subCategory.primaryCategoryId]) {
            acc[subCategory.primaryCategoryId] = [];
        }

        acc[subCategory.primaryCategoryId].push(subCategory);

        return acc;
    }, {} as Record<string, SubCategory[]>);
    
  return (
    <div className="flex justify-center gap-20 w-full max-w-[800px]">

    {   categories.map((category) => (
            <div className="" key={category.id}>
                <h3 className="mb-4 text-sidebar-foreground font-bold capitalize">
                    {category.name}
                </h3>
                <ul>
                    {(groupedSubCategories[category.id] ?? []).map((subCategory) => (
                        <li key={subCategory.id} className="mb-2 font-normal transition-colors text-sidebar-foreground opacity-80 hover:opacity-60 capitalize">
                            <Link
                                href={`/shop?category=${category.slug}&page=1`}
                                className=""
                            >
                                {subCategory.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        ))
    }
    </div>
  )
}

export function NavMenuStylesPanel() {
  
  return (
    <div className="grid grid-cols-4 gap-10 w-full max-w-[800px]">
        <div className="col-span-2 flex grid grid-cols-2 gap-2">
            <div className="relative aspect-[3/5] overflow-hidden">
                <Image
                    src="/images/mobile-nav/styles-hero2.jpg"
                    alt="Styles Hero"
                    fill
                    className="object-cover"
                    sizes="100vw"
                />
            </div>
            <div className="relative aspect-[3/5] overflow-hidden">
                <Image
                    src="/images/mobile-nav/styles-hero.jpg"
                    alt="Styles Hero"
                    fill
                    className="object-cover"
                    sizes="100vw"
                />
            </div>
        </div>
        <div className="col-span-2">
            <h2 className='text-2xl font-semibold text-sidebar-foreground'>
                Find looks that match your personality.
            </h2>
            <p className='text-sidebar-foreground text-sm mt-4'>
                Every outfit is thoughtfully styled by combining shirts, trousers, shoes, jackets, 
                accessories, and finishing details that work together effortlessly.
            </p>
            <a
                href="/styles"
                className={`mt-5 ${buttonVariants({ size: "lg" })}`}
            >
                Shop Styles
            </a>
        </div>
    </div>
  )
}

export function NavMenuCollectionPanel() {
  
  return (
    <div className="grid grid-cols-4 gap-10 w-full max-w-[800px]">
        <div className="col-span-2">
            <div className="relative aspect-[5/3] overflow-hidden">
                <Image
                    src="/images/mobile-nav/collections-hero.jfif"
                    alt="Styles Hero"
                    fill
                    className="object-cover"
                    sizes="100vw"
                />
            </div>
        </div>
        <div className="col-span-2">
            <h2 className='text-2xl font-semibold text-sidebar-foreground'>
                Latest Collections
            </h2>
            <div className='mt-4'>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 p-0 m-0">
                    {collections.map((item) => (
                        <li className="text-sidebar-foreground hover:opacity-60 text-sm capitalize" key={item.name}>
                            <a href={`/styles?collection=${item.slug}&page=1`}>
                                {item.name}
                            </a>
                        </li>
                    ))}

                </ul>
            </div>
        </div>
    </div>
  )
}


export default function MegaMenu() {
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const { setTheme } = useTheme()

const totalCartItems = useAppSelector(selectCartCount);

  return (
    <div>
        <header
        className="relative border-b bg-background"
        onMouseLeave={() => setActiveMenu(null)}
        >
        {/* Top Navigation */}

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 gap-4 text-sidebar-foreground">
                <div className="md:hidden">
                    {/* MOBILE NAVIGATION */}
                    {/* <MobileMenu /> */}
                    <MobileNav />
                </div>
                <Link href="/">
                    <div className="text-xl font-black">
                        OUTFITZ
                    </div>
                </Link>
            <nav className="hidden md:flex gap-10">

            {navigation.map((item, index) => (
                <a
                key={item.label}
                onMouseEnter={() => setActiveMenu(index)}
                href={item.href}
                className="text-sm text-sidebar-foreground hover:opacity-60 transition-colors"
                // className={`text-sm text-secondary hover:text-primary transition-colors ${buttonVariants({ variant: "link", size: "lg" })}`}
                >
                {item.label}
                </a>
            ))}

            </nav>

            <div className="relative flex items-center gap-6">
                <div className="flex items-center gap-2 md:border rounded-md px-1 py-0.5">
                    <Search size={18} className=""/>
                    <span className="hidden text-sm md:inline-block text-neutral-400">Search</span>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/cart" className="relative">
                        <ShoppingBag size={18} />

                        {totalCartItems > 0 && (
                        <Badge
                            className="absolute -top-3 -right-2
                            h-4
                            min-w-4
                            rounded-full
                            px-1
                            flex
                            items-center
                            justify-center
                            text-[10px]
                            leading-none
                            "
                        >
                            {totalCartItems}
                        </Badge>
                        )}
                    </Link>
                    <User size={18}/>
                    <DropdownMenu>
                        <DropdownMenuTrigger render={
                            <Button variant="outline" size="icon">
                                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                                <span className="sr-only">Toggle theme</span>
                            </Button>}
                        />
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setTheme("light")}>
                                Light
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setTheme("dark")}>
                                Dark
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </div>

        {/* Mega Menu */}

        <AnimatePresence>

            {activeMenu !== null && (

                <motion.div
                    initial={{
                        opacity: 0,
                        y: -15,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        y: -15,
                    }}
                    transition={{
                        duration: .25,
                    }}
                    className="absolute left-0 top-full w-full border-t bg-background shadow-xl z-50"
                >
                    <div className="w-full flex items-center justify-center px-10 py-10">

                    {(() => {
                        if (navigation[activeMenu].label === 'Shop') {
                            return <NavMenuShopPanel />;
                        }
                        if (navigation[activeMenu].label === 'Styles') {
                            return <NavMenuStylesPanel />;
                        }
                        if (navigation[activeMenu].label === 'Collections') {
                            return <NavMenuCollectionPanel />;
                        }
                    })()}

                        {/* {navigation[activeMenu].sections.map((section) => (
                            <div key={section.title}>
                                <h3 className="mb-4 font-semibold">
                                    {section.title}
                                </h3>
                                <ul className="space-y-2">
                                    {section.items.map((item) => (
                                        <li key={item}>
                                            <Link
                                                href="#"
                                                className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                            >
                                                {item}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))} */}

                    </div>

                </motion.div>

            )}

        </AnimatePresence>

        </header>
    </div>
  );
}