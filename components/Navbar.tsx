"use client";
import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/About" },
    { name: "Practice Areas", href: "/Practice_Areas" },
    { name: "Blog", href: "/Blog" },
    { name: "Case-Results", href: "/case-results" },
    { name: "Contact", href: "/Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur">
      <div className="site-container">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Logo */}
          <div className="flex min-w-0 items-center gap-2">
            <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-navy text-xl text-amber-300">⚖</span>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-base font-bold tracking-tight text-brand-navy sm:text-xl">
                Advocate Chakraborty
              </span>
              <span className="truncate text-[9px] uppercase tracking-[0.16em] text-slate-500 sm:text-[10px]">
                Judge Court of Bangladesh
              </span>
            </div>
          </div>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm font-medium text-slate-700 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="transition-colors duration-200 hover:text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
              >
                {item.name === "Case-Results" ? "Case Results" : item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <div className="lg:hidden">
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen(true)}
              className="rounded-md p-2 text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              <HiMenu className="h-7 w-7" />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar for mobile */}
      <div
        aria-hidden={!sidebarOpen}
        className={`fixed right-0 top-0 z-50 h-full w-72 transform bg-brand-navy shadow-2xl transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <span className="text-lg font-bold text-white">Navigation</span>
          <button
            type="button"
            aria-label="Close navigation menu"
            tabIndex={sidebarOpen ? 0 : -1}
            onClick={() => setSidebarOpen(false)}
            className="rounded-md p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
          >
            <HiX className="h-7 w-7" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              tabIndex={sidebarOpen ? 0 : -1}
              className="rounded-lg px-4 py-3 text-base font-medium text-slate-100 transition-colors hover:bg-white/10 hover:text-amber-300"
              onClick={() => setSidebarOpen(false)}
            >
              {item.name === "Case-Results" ? "Case Results" : item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          role="presentation"
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px]"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </header>
  );
}