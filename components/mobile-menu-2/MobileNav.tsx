"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft, Menu, X } from "lucide-react";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { categories, subCategories } from "@/data/categories";

const primaryLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Styles", href: "/styles" },
  { label: "Collections", href: "/collections" },
];

const secondaryLinks = [
  { label: "Help", href: "/help" },
  { label: "Track Orders", href: "/track-orders" },
  { label: "Sign Up", href: "/sign-up" },
];

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const [showCategories, setShowCategories] = React.useState(false);

  // Let the close animation finish before resetting to the root panel,
  // so re-opening the nav never flashes the categories screen first.
  React.useEffect(() => {
    if (open) return;
    const timeout = setTimeout(() => setShowCategories(false), 300);
    return () => clearTimeout(timeout);
  }, [open]);

  const closeNav = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={
        <button aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      }/>


      <SheetContent
        side="left"
        className="h-[100dvh] w-screen max-w-none overflow-hidden p-0 [&>button]:hidden"
      >
        {/* Viewport for the two stacked screens. overflow-hidden here is what
            makes the categories panel appear to slide "in front of" the root
            panel, app-navigation-stack style, instead of just being visible
            off-screen. */}
        <div className="relative h-full w-full overflow-hidden">
          {/* ---------------- Root panel ---------------- */}
          <div
            className={cn(
              "absolute inset-0 flex h-full w-full flex-col bg-background transition-transform duration-300 ease-in-out",
              showCategories ? "-translate-x-1/3" : "translate-x-0"
            )}
            aria-hidden={showCategories}
          >
            <div className="flex items-center justify-between px-6 pb-6 pt-8">
              <span className="text-xl font-bold tracking-tight">OUTFITZ</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close menu"
                onClick={closeNav}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <ScrollArea className="flex-1 px-6 h-[300px] w-full ">
              <nav className="flex flex-col">
                {primaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="py-3 text-xl font-semibold"
                    onClick={closeNav}
                  >
                    {link.label}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={() => setShowCategories(true)}
                  className="flex items-center justify-between py-3 text-left text-lg font-semibold"
                  aria-expanded={showCategories}
                  aria-controls="categories-panel"
                >
                  Categories
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </button>
              </nav>
            </ScrollArea>

            <div className="border-t px-6 py-6">
              <nav className="flex flex-col gap-1">
                {secondaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="py-2 text-sm text-muted-foreground"
                    onClick={closeNav}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* ---------------- Categories sub-panel ---------------- */}
          <div
            id="categories-panel"
            role="dialog"
            aria-label="Categories"
            className={cn(
              "absolute inset-0 flex h-full w-full flex-col bg-background transition-transform duration-300 ease-in-out",
              showCategories ? "translate-x-0" : "translate-x-full"
            )}
            aria-hidden={!showCategories}
          >
            <div className="flex items-center justify-between px-4 pb-4 pt-6">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Back to menu"
                onClick={() => setShowCategories(false)}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close menu"
                onClick={closeNav}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <ScrollArea className="flex-1 px-6 pb-6 h-[300px] w-full">
              <div className="flex flex-col gap-6">
                {categories.map((category) => {
                  const children = subCategories.filter(
                    (sub) => sub.primaryCategoryId === category.id
                  );

                  return (
                    <div key={category.id}>
                      <h3 className="mb-2 text-xl font-semibold capitalize">
                        {category.name}
                      </h3>
                      <div className="flex flex-col">
                        {children.map((sub) => (
                          <Link
                            key={sub.id}
                            href={`/shop?category=${sub.slug}&page=1`}
                            className="py-1.5 text-lg capitalize text-muted-foreground"
                            onClick={closeNav}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
