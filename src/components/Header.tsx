"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/#home", label: "Home", id: "home" },
  { href: "/#why-alignment", label: "Why Alignment", id: "why-alignment" },
  { href: "/#framework", label: "Framework", id: "framework" },
  { href: "/#impact", label: "Impact", id: "impact" },
  {
    href: "/#solutions",
    label: "Solutions",
    id: "solutions",
    accent: true,
  },
  { href: "/#vision", label: "Vision & Mission", id: "vision" },
];

export const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="pe-head">
        <div className="pe-head-inner">
          <Link
            className="pe-logo"
            href="/#home"
            aria-label="PRIMETHIC home"
            onClick={closeMenu}
          >
            <Image
              src="/logo/primethic-logo-blue.svg"
              alt=""
              width={32}
              height={32}
              className="h-[28px] w-auto"
              priority
            />
            <span>PRIMETHIC</span>
          </Link>

          <nav className="pe-head-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isCurrent =
                (pathname === "/" && item.id === "home") ||
                (pathname === "/alignment-in-hiring-systems" &&
                  item.id === "solutions");
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={item.accent ? "pe-nav-accent" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            ref={toggleRef}
            className="pe-menu-toggle"
            id="menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>

        <nav
          id="mobile-menu"
          className="pe-mobile-menu"
          aria-label="Mobile navigation"
          hidden={!isMenuOpen}
        >
          {NAV_ITEMS.map((item) => (
            <Link key={item.id} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <div className="pe-head-spacer" aria-hidden="true" />
    </>
  );
};
