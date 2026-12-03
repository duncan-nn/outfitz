import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  looks: [
    { label: "LOOKS", href: "/styles" },
    { label: "BRANDS", href: "/shop" },
    { label: "STYLE", href: "/styles" },
    { label: "THE EDIT", href: "/" },
  ],
  contact: [
    { label: "CONTACT", href: "/" },
    { label: "DELIVERY", href: "/" },
    { label: "RETURNS", href: "/" },
    { label: "FAQS", href: "/" },
    { label: "SIZE GUIDE", href: "/" },
  ],
};

const socialLinks = [
  { label: "INSTAGRAM", href: "https://instagram.com/" },
  { label: "TIKTOK", href: "https://tiktok.com/" },
  { label: "PINTEREST", href: "https://pinterest.com/" },
];

export default function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-[#414141] px-5 pb-6 pt-12 text-white sm:px-8 sm:pb-8 sm:pt-16 lg:px-[6%] lg:pb-8 lg:pt-16">
      <div className="mx-auto max-w-[1600px]">
        {/* Footer information */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14 lg:grid-cols-[1.5fr_0.7fr_1.2fr_0.65fr_0.65fr] lg:gap-8">
          {/* Newsletter */}
          <div className="max-w-sm">
            <p className="text-sm font-normal uppercase leading-[1.65] tracking-[0.12em] text-white/90">
              Get new arrivals, curated
              <br />
              looks and style edits
              <br />
              delivered to your inbox.
            </p>

            <div className="mt-14 flex w-full items-center border-b border-white/40 pb-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>

              <input
                id="footer-email"
                type="email"
                name="email"
                placeholder="EMAIL ADDRESS"
                autoComplete="email"
                required
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/90 focus-visible:ring-0"
              />

              <button
                type="button"
                disabled
                aria-label="Newsletter subscription currently unavailable"
                className="ml-4 cursor-not-allowed text-2xl leading-none opacity-40"
              >
                →
              </button>
            </div>
          </div>

          {/* Social links */}
          <nav
            aria-label="Social media"
            className="flex flex-col items-start gap-2"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm uppercase tracking-[0.12em] transition-opacity hover:opacity-60"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <div className="text-sm uppercase leading-[1.65] tracking-[0.12em]">
            <p>© {new Date().getFullYear()}</p>
            <p>OUTFITZ CREATIVE CO.</p>
          </div>

          {/* Looks navigation */}
          <nav aria-label="Explore">
            <ul className="flex flex-col items-start gap-2">
              {footerLinks.looks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm uppercase tracking-[0.12em] transition-opacity hover:opacity-60"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact navigation */}
          <nav aria-label="Customer support">
            <ul className="flex flex-col items-start gap-2">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm uppercase tracking-[0.12em] transition-opacity hover:opacity-60"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Large logo image */}
        <div className="mt-20 sm:mt-24 lg:mt-32">
          <Link
            href="/"
            aria-label="OUTFITZ home"
            className="block w-full"
          >
            <Image
              src="/images/outfitz-logo-white.png"
              alt="OUTFITZ"
              width={1600}
              height={300}
              priority={false}
              sizes="100vw"
              className="h-auto w-full object-contain object-center"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}