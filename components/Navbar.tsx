"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 64rem)");
    const closeSidebarOnDesktop = () => {
      if (desktopQuery.matches) setSidebarOpen(false);
    };

    desktopQuery.addEventListener("change", closeSidebarOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeSidebarOnDesktop);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/About" },
    { name: "Team", href: "/Team" },
    { name: "Practice Areas", href: "/Practice_Areas" },
    { name: "Blog", href: "/Blog" },
    { name: "Contact", href: "/Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-navy text-body">
      <div className="site-container">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Logo */}
          <div className="flex min-w-0 items-center gap-2">
            <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border text-xl text-accent">⚖</span>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-base font-bold tracking-tight text-heading sm:text-xl">
                Advocate Chakraborty
              </span>
              <span className="truncate text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
                Judge Court of Bangladesh
              </span>
            </div>
          </div>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm font-medium text-heading lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="border-b border-transparent py-1 transition-colors duration-200 aria-[current=page]:border-accent aria-[current=page]:text-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {item.name}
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
              className="rounded-md p-2 text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <HiMenu className="h-7 w-7" />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar for mobile */}
      <div
        aria-hidden={!sidebarOpen}
        className={`fixed right-0 top-0 z-50 h-full w-72 transform border-l border-border bg-navy transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border p-5">
          <span className="text-lg font-bold text-heading">Navigation</span>
          <button
            type="button"
            aria-label="Close navigation menu"
            tabIndex={sidebarOpen ? 0 : -1}
            onClick={() => setSidebarOpen(false)}
            className="rounded-md p-2 text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
              className="rounded-lg px-4 py-3 text-base font-medium text-muted transition-colors hover:border hover:border-border hover:text-accent"
              onClick={() => setSidebarOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

    </header>
  );
}