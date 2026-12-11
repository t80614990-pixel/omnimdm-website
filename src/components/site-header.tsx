"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand-mark";

const links = [
  { label: "Home", href: "/" },
  { label: "Platform", href: "/#platform" },
  { label: "Features", href: "/features" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return href === pathname;
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="OmniMDM home" onClick={closeMenu}>
          <BrandMark />
          <span className="brand-wordmark">OMNI<span>MDM</span></span>
        </Link>
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          aria-label="Primary navigation"
          className={`primary-navigation${menuOpen ? " navigation-open" : ""}`}
          id="primary-navigation"
        >
          <div className="nav-links">
            {links.map((link) => (
              <Link
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`nav-link${isActive(link.href) ? " nav-link-active" : ""}`}
                href={link.href}
                key={link.label}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link className="nav-cta" href="/contact" onClick={closeMenu}>
            Get in touch <ArrowUpRight size={14} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
