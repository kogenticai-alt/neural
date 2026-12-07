"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/homepage";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header${isScrolled || mobileOpen ? " is-scrolled" : ""}`}
    >
      <div className="site-container header-inner">
        <BrandLogo />

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-gold text-gold-foreground hover:bg-gold/90 shadow-sm h-10 rounded-md px-8 transition-colors"
          >
            Pitch Us
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center size-10 rounded-md border border-on-dark/20 text-on-dark hover:bg-on-dark/10 transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-navy border-b border-on-dark/15 px-5 py-6 shadow-lg">
          <nav
            className="flex flex-col gap-4 text-base font-medium"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-on-dark-muted hover:text-on-dark py-1.5 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-gold text-gold-foreground hover:bg-gold/90 shadow-sm h-10 rounded-md px-6 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Pitch Us
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
