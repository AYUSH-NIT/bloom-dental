"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CLINIC, NAV_LINKS, buildWhatsAppUrl } from "@/data/clinic";
import { REVIEWS_CONFIG } from "@/data/reviews";
import {
  CloseIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  ToothLogoIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const visibleNavLinks = NAV_LINKS.filter(
    (item) => !item.isOptional || REVIEWS_CONFIG.showOnHomepage
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/95 backdrop-blur-md">
      {/* Subtle Top Utility Strip (Desktop) */}
      <div className="hidden border-b border-line/60 bg-sand/70 text-xs text-ink-muted md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5 text-sage" />
              {CLINIC.address.full}
            </span>
            <span className="hidden text-line lg:inline">|</span>
            <span className="hidden lg:inline">
              Languages: {CLINIC.languages.join(", ")}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={CLINIC.phones.primary.href}
              className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-sage"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-sage" />
              {CLINIC.phones.primary.display}
            </a>
            <a
              href={CLINIC.maps.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sage underline-offset-4 hover:underline"
            >
              Google Maps Directions
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint text-sage transition-colors group-hover:bg-sage group-hover:text-white">
            <ToothLogoIcon className="h-6 w-6" />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-lg font-semibold leading-tight tracking-tight text-ink">
              {CLINIC.shortName}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-ink-subtle uppercase">
              Multi-Speciality Clinic
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {visibleNavLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-medium transition-colors focus:outline-none focus-visible:text-sage ${
                  isActive
                    ? "font-semibold text-sage"
                    : "text-ink-muted hover:text-sage"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTAs */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={CLINIC.phones.primary.href}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sage/35 bg-white px-4 py-2 text-sm font-semibold text-sage transition-colors hover:border-sage hover:bg-sage-tint/60"
          >
            <PhoneIcon className="h-4 w-4" />
            Call Now
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-sage px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-dark"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-ivory text-ink transition-colors hover:bg-sage-tint lg:hidden"
        >
          {mobileMenuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-line bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {visibleNavLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-sage-tint text-sage-dark font-semibold"
                      : "text-ink hover:bg-sage-tint/70 hover:text-sage"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-line pt-4 md:hidden">
            <a
              href={CLINIC.phones.primary.href}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-sage/40 bg-white px-4 text-sm font-semibold text-sage"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-sage px-4 text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
