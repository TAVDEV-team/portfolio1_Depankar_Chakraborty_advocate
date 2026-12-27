"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaBalanceScale } from "react-icons/fa";
import { HiX } from "react-icons/hi";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/About" },
  { name: "Team", href: "/Team" },
  { name: "Practice Areas", href: "/Practice_Areas" },
  { name: "Blog", href: "/Blog" },
  { name: "Contact", href: "/Contact" },
];

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuCloseButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 64rem)");
    const closeSidebarOnDesktop = () => {
      if (desktopQuery.matches) setSidebarOpen(false);
    };

    desktopQuery.addEventListener("change", closeSidebarOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeSidebarOnDesktop);
  }, []);

  useEffect(() => {
    if (!sidebarOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    menuCloseButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [sidebarOpen]);

  return (
    <>
      <div aria-hidden="true" className="hidden h-20 lg:block" />
      <header
        className={`sticky top-0 z-50 border-b border-white/10 bg-navy text-body shadow-[0_12px_36px_rgba(0,0,0,0.12)] transition-[background-color,box-shadow,backdrop-filter] duration-300 after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-gradient-to-r after:from-transparent after:via-accent/35 after:to-transparent lg:fixed lg:inset-x-0 lg:top-0 lg:bg-navy lg:backdrop-blur-none ${
          isScrolled ? "lg:bg-navy/90 lg:backdrop-blur-md" : ""
        }`}
      >
      <div className="site-container">
        <div
          className={`flex h-[4.5rem] items-center justify-between transition-[height] duration-300 sm:h-20 ${
            isScrolled ? "lg:h-[4.25rem]" : ""
          }`}
        >
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label="Advocate Chakraborty home"
          >
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/5 text-lg text-accent transition-all duration-300 group-hover:bg-accent/10 ${
                isScrolled ? "lg:h-9 lg:w-9" : ""
              }`}
            >
              <FaBalanceScale aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span
                className={`truncate font-serif text-base font-semibold tracking-tight text-heading transition-[font-size] duration-300 sm:text-xl ${
                  isScrolled ? "lg:text-lg" : ""
                }`}
              >
                Advocate Chakraborty
              </span>
              <span className="truncate text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
                Judge Court of Bangladesh
              </span>
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-4 text-sm font-medium lg:flex xl:gap-6"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="relative py-2 text-muted transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-heading hover:after:scale-x-100 aria-[current=page]:text-accent aria-[current=page]:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/Contact"
              className={`ml-1 inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-4 font-semibold text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                isScrolled ? "lg:min-h-10 lg:px-3" : ""
              }`}
            >
              Consultation
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </Link>
          </nav>

          <button
            type="button"
            aria-label={sidebarOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-navigation"
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((open) => !open)}
            className="group grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/25 bg-white/[0.03] text-heading transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 hover:shadow-[0_0_24px_rgba(210,176,108,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
          >
            <span aria-hidden="true" className="flex w-5 flex-col items-start gap-1">
              <span
                className={`h-px bg-accent transition-all duration-300 ${
                  sidebarOpen ? "w-5 translate-y-[5px] rotate-45" : "w-5"
                }`}
              />
              <span
                className={`h-px bg-heading transition-all duration-200 ${
                  sidebarOpen ? "w-0 opacity-0" : "w-3"
                }`}
              />
              <span
                className={`h-px bg-accent transition-all duration-300 ${
                  sidebarOpen ? "w-5 -translate-y-[5px] -rotate-45" : "w-4"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        aria-hidden={!sidebarOpen}
        className={`fixed inset-0 z-[60] lg:hidden ${
          sidebarOpen ? "visible" : "pointer-events-none invisible"
        }`}
      >
        <button
          type="button"
          tabIndex={sidebarOpen ? 0 : -1}
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
          className={`absolute inset-0 bg-black/55 backdrop-blur-sm transition-opacity duration-300 ${
            sidebarOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,24rem)] flex-col border-l border-white/10 bg-navy shadow-[-24px_0_80px_rgba(0,0,0,0.35)] transition-transform duration-300 ${
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <Link
              href="/"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-accent/30 bg-accent/5 text-accent">
                <FaBalanceScale aria-hidden="true" />
              </span>
              <span>
                <span className="block font-serif text-lg font-semibold text-heading">
                  Advocate Chakraborty
                </span>
              </span>
            </Link>
            <button
              ref={menuCloseButtonRef}
              type="button"
              tabIndex={sidebarOpen ? 0 : -1}
              aria-label="Close navigation menu"
              onClick={() => setSidebarOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-muted transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <HiX aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col px-5 py-7">
            <p className="eyebrow mb-4 px-3 text-accent">Explore</p>
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                tabIndex={sidebarOpen ? 0 : -1}
                className="group flex items-center gap-4 rounded-lg px-3 py-3.5 text-heading transition-colors hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-[current=page]:bg-accent/[0.08] aria-[current=page]:text-accent"
                onClick={() => setSidebarOpen(false)}
              >
                <span className="flex-1 font-medium">{item.name}</span>
                <FaArrowRight
                  aria-hidden="true"
                  className="text-xs text-accent opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 group-aria-[current=page]:opacity-100"
                />
              </Link>
            ))}
          </nav>

          <div className="mt-auto border-t border-white/10 p-6">
            <p className="mb-4 text-sm leading-6 text-muted">
              Clear advice. Principled advocacy.
            </p>
            <Link
              href="/Contact"
              onClick={() => setSidebarOpen(false)}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-accent bg-accent px-5 font-semibold text-accent-ink transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Request a Consultation
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </Link>
          </div>
        </aside>
      </div>
      </header>
    </>
  );
}
