"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { selectCartCount } from "@/lib/features/cart/cartSelectors";
import { useAppSelector } from "@/lib/hooks";

const mainLinks = [
  { label: "LOOKS", href: "/styles" },
  { label: "SHOP", href: "/shop" },
  { label: "BRANDS", href: "/shop" },
  { label: "NEW IN", href: "/shop?sort=newest" },
  { label: "SALE", href: "/shop" },
];

const secondaryLinks = [
  { label: "SEARCH", href: "/" },
  { label: "ACCOUNT", href: "/" },
  { label: "BAG", href: "/cart" },
];

const mobileMenuLinks = [
  { label: "LOOKS", href: "/styles" },
  { label: "SHOP", href: "/shop" },
  { label: "BRANDS", href: "/" },
  { label: "NEW IN", href: "/shop?sort=newest" },
  { label: "SALE", href: "/shop?sale=true" },
];

const mobileUtilityLinks = [
  { label: "SEARCH", href: "/" },
  { label: "ACCOUNT", href: "/" },
  { label: "BAG", href: "/cart" },
];

function BrandLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      aria-label="OUTFITZ home"
      onClick={onClick}
      className="relative block w-[82px] shrink-0 sm:w-[92px]"
    >
      <Image
        src="/images/outfitz-logo-black.png"
        alt="OUTFITZ"
        width={200}
        height={50}
        priority
        className="h-auto w-full object-contain"
      />
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const totalCartItems = useAppSelector(selectCartCount);

  const closeMenu = () => setMenuOpen(false);

  // Close the menu with Escape and prevent background scrolling.
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="relative z-40 w-full bg-white">
        <div className="mx-auto flex h-[80px] max-w-[1800px] items-center justify-between px-5 sm:h-[80px] sm:px-8 lg:h-[80px] lg:px-[5%]">
          {/* Logo */}
          <BrandLogo />

          {/* Desktop primary navigation */}
          <nav
            aria-label="Main navigation"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 lg:flex xl:gap-7"
          >
            {mainLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="whitespace-nowrap text-xs font-normal uppercase transition-opacity hover:opacity-50"
              >
                {link.label}
              </Link>
            ))}
          </nav>
            {/* Desktop utility navigation */}
            <nav
              aria-label="Account and shopping"
              className="ml-auto hidden items-center gap-4 lg:flex xl:gap-5"
            >
              {secondaryLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="relative whitespace-nowrap text-xs font-normal uppercase transition-opacity hover:opacity-50"
                >
                  <span>{link.label}</span>

                  {link.label === "BAG" && totalCartItems > 0 && (
                    <span
                      className="absolute -right-4 -top-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-black px-1 text-[8px] font-medium leading-none text-white"
                      aria-label="Cart item count"
                    >
                      {totalCartItems}
                    </span>
                  )}
                </Link>
              ))}
            </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden"
          >
            <span
              className={`h-px w-8 bg-black transition-transform duration-300 ${
                menuOpen ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-8 bg-black transition-transform duration-300 ${
                menuOpen ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile drawer and backdrop */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className={`absolute inset-0 h-full w-full bg-black/20 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Sidebar */}
        <aside
          id="mobile-navigation"
          aria-label="Mobile navigation"
          aria-modal={menuOpen ? true : undefined}
          role="dialog"
          inert={!menuOpen}
          className={`absolute inset-y-0 right-0 flex w-[90%] max-w-[760px] flex-col overflow-y-auto bg-[#EFEBE8] px-7 pb-10 pt-10 text-black transition-transform duration-500 ease-in-out sm:px-12 sm:pt-14 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between">
            <BrandLogo onClick={closeMenu} />

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path
                  d="M4 4L20 20M20 4L4 20"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
            </button>
          </div>

          {/* Main links */}
          <nav aria-label="Mobile main navigation" className="mt-24 sm:mt-32">
            {mobileMenuLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="flex min-h-[74px] items-center border-b border-black/90 py-4 text-[2rem] font-normal uppercase leading-tight tracking-[0.04em] transition-opacity hover:opacity-50 sm:min-h-[92px] sm:text-[2.5rem]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Utility links */}
          <nav
            aria-label="Mobile account and shopping"
            className="mt-16 flex flex-col items-start gap-6 sm:mt-20"
          >
            {mobileUtilityLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="relative text-base font-normal uppercase tracking-[0.16em] transition-opacity hover:opacity-50 sm:text-lg"
              >
                <span>{link.label}</span>

                {link.label === "BAG" && totalCartItems > 0 && (
                  <span
                    className="absolute -right-5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[9px] font-medium leading-none text-white"
                    aria-label="Cart item count"
                  >
                    {totalCartItems}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}