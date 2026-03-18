"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/hebergements", label: "Hébergements" },
  { href: "/services", label: "Services" },
  { href: "/galerie", label: "Galerie" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-warm-white/95 backdrop-blur-md shadow-sm border-b border-beige"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight group">
            <span
              className={`text-base font-bold tracking-wide transition-colors ${
                scrolled ? "text-forest" : "text-warm-white"
              }`}
            >
              Camping Moulin Jacquot
            </span>
            <span
              className={`text-xs tracking-widest uppercase transition-colors ${
                scrolled ? "text-sage" : "text-sage-light"
              }`}
            >
              La Belle Étoile · Accolay
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-sage ${
                  scrolled ? "text-foreground" : "text-warm-white/90"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-2 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide bg-sage text-warm-white hover:bg-sage-dark transition-colors shadow-sm"
            >
              Réserver
            </Link>
          </nav>

          {/* Mobile burger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-foreground" : "bg-warm-white"
              } ${open ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-foreground" : "bg-warm-white"
              } ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-foreground" : "bg-warm-white"
              } ${open ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-beige bg-warm-white/98 backdrop-blur-md pb-6">
            <nav className="flex flex-col gap-1 pt-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-foreground hover:text-sage hover:bg-cream rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-4 pt-2">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="block text-center px-5 py-3 rounded-full text-sm font-semibold bg-sage text-warm-white hover:bg-sage-dark transition-colors"
                >
                  Réserver
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
