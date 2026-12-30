"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { useApp } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { RESTAURANT_INFO } from "@/data/restaurant";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#signature", label: "Signature" },
  { href: "/#experiences", label: "Tasting & Gifts" },
  { href: "/#menu", label: "Menu" },
  { href: "/#story", label: "Our Story" },
  { href: "/#visit", label: "Visit" },
];

export function Navbar({ solid = false }: { solid?: boolean }) {
  const { theme, toggleTheme, openReservation, openCart, cartCount } = useApp();
  const [windowScrolled, setWindowScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrolled = solid || windowScrolled;

  useEffect(() => {
    if (solid) return;
    const handleScroll = () => {
      setWindowScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [solid]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-surface/85 dark:bg-surface/80 backdrop-blur-xl border-b border-hairline py-3 shadow-[0_4px_30px_rgba(0,0,0,0.04)]"
            : "bg-gradient-to-b from-black/55 via-black/25 to-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className={cn(
              "group flex items-baseline gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm",
              scrolled ? "text-ink" : "text-white"
            )}
          >
            <span className="font-serif text-2xl sm:text-[1.75rem] font-semibold tracking-[0.14em]">
              {RESTAURANT_INFO.name}
            </span>
            <span
              className={cn(
                "hidden sm:inline-block text-[10px] uppercase tracking-[0.22em] transition-opacity",
                scrolled ? "text-ink-muted" : "text-white/75"
              )}
            >
              {RESTAURANT_INFO.city}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-xs uppercase tracking-[0.16em] font-medium transition-colors relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100",
                  scrolled
                    ? "text-ink-muted hover:text-ink after:bg-accent"
                    : "text-white/85 hover:text-white after:bg-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? "Switch to obsidian dark mode"
                  : "Switch to warm light mode"
              }
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors cursor-pointer",
                scrolled
                  ? "text-ink hover:bg-surface-subtle"
                  : "text-white hover:bg-white/15"
              )}
            >
              {theme === "light" ? (
                <Moon className="h-[18px] w-[18px]" />
              ) : (
                <Sun className="h-[18px] w-[18px]" />
              )}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open pre-order bag"
              className={cn(
                "relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors cursor-pointer",
                scrolled
                  ? "text-ink hover:bg-surface-subtle"
                  : "text-white hover:bg-white/15"
              )}
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-foreground tabular-nums"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            <Button
              onClick={() => openReservation()}
              size="sm"
              className="hidden sm:inline-flex h-10 px-5 text-xs uppercase tracking-[0.14em]"
            >
              Reserve a Table
            </Button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className={cn(
                "inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full transition-colors cursor-pointer",
                scrolled
                  ? "text-ink hover:bg-surface-subtle"
                  : "text-white hover:bg-white/15"
              )}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[68px] z-30 border-b border-hairline bg-surface/95 backdrop-blur-xl px-6 py-6 shadow-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-hairline/60 py-3 font-serif text-2xl text-ink hover:text-accent transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-sans uppercase tracking-widest text-ink-faint">
                    →
                  </span>
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openReservation();
                }}
                size="lg"
                className="w-full"
              >
                Reserve a Table
              </Button>
              <p className="text-center text-xs text-ink-muted tabular-nums">
                {RESTAURANT_INFO.addressLine1} · {RESTAURANT_INFO.phone}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
