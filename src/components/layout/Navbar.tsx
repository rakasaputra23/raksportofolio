"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navLinks, site } from "@/data/site";
import T from "@/components/ui/T";
import LanguageSwitch from "@/components/layout/LanguageSwitch";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const isScrolled = () => window.scrollY > 48;
const isScrolledOnServer = () => false;

export default function Navbar() {
  const pathname = usePathname();
  // Setelah di-scroll, navbar berubah menjadi "dynamic island" yang melayang.
  const compact = useSyncExternalStore(subscribeScroll, isScrolled, isScrolledOnServer);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const islandRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  // Tutup menu saat halaman berganti (termasuk tombol back).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Tutup menu dengan Escape atau ketukan di luar navbar.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus({ preventScroll: true });
    };
    const onPointer = (e: PointerEvent) => {
      if (!islandRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      className="pointer-events-none sticky top-0 z-50 h-16"
      style={{ viewTransitionName: "site-header" }}
    >
      <div
        ref={islandRef}
        data-compact={compact}
        className={`pointer-events-auto relative mx-auto border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          compact
            ? "top-2.5 w-[calc(100%-1.5rem)] max-w-md rounded-[1.35rem] border-accent/25 bg-surface/85 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.8),0_0_30px_-14px_rgba(37,99,235,0.8)] backdrop-blur-xl"
            : `top-0 w-full max-w-[100%] rounded-none border-transparent ${open ? "bg-bg/95" : "bg-transparent"}`
        }`}
      >
        <nav
          className={`mx-auto flex items-center justify-between transition-all duration-500 ${
            compact ? "h-14 max-w-6xl px-2.5" : "h-16 max-w-6xl px-5 sm:px-8"
          }`}
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight"
            aria-label={`${site.name} — home`}
          >
            <span
              className={`grid place-items-center font-mono text-sm transition-all duration-500 ${
                compact
                  ? "h-9 w-9 rounded-xl bg-primary text-white shadow-[0_0_18px_-4px_rgba(37,99,235,0.9)]"
                  : "h-8 w-8 rounded-lg bg-primary/15 text-accent ring-1 ring-line group-hover:bg-primary/30"
              }`}
            >
              {"</>"}
            </span>
            <span>{site.shortName}</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Link desktop: hanya saat berada di bagian atas halaman */}
            {!compact && (
              <ul className="hidden items-center gap-1 md:flex">
                {navLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`relative block rounded-full px-3 py-2 text-sm transition-colors lg:px-4 ${
                          active
                            ? "bg-primary/20 text-white ring-1 ring-accent/30"
                            : "text-muted hover:text-white"
                        }`}
                      >
                        <T en={link.label} id={link.labelId} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}

            <LanguageSwitch />

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`grid h-10 w-10 place-items-center ring-1 transition-all duration-300 ${
                compact ? "rounded-full bg-bg/60 ring-accent/25" : "rounded-lg ring-line md:hidden"
              } ${open ? "ring-accent/60" : "hover:bg-surface"}`}
            >
              <span className="relative block h-3 w-[1.1rem]">
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-fg transition-all ${
                    open ? "top-[5px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[5px] h-0.5 w-full rounded-full bg-fg transition-opacity ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-fg transition-all ${
                    open ? "top-[5px] -rotate-45" : "top-[10px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        {/* Panel menu: melayang di bawah navbar, tidak menggeser isi halaman */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="site-menu"
              initial={{ opacity: 0, y: reduceMotion ? 0 : -8, scale: reduceMotion ? 1 : 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -8, scale: reduceMotion ? 1 : 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={`absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] origin-top overflow-y-auto rounded-[1.35rem] border border-accent/25 bg-surface p-2 shadow-[0_24px_50px_-16px_rgba(0,0,0,0.85)] ${
                compact ? "" : "mx-3 md:hidden"
              }`}
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base transition ${
                          active
                            ? "bg-primary/20 text-white ring-1 ring-inset ring-accent/30"
                            : "text-muted hover:bg-bg/60 hover:text-white"
                        }`}
                      >
                        <T en={link.label} id={link.labelId} />
                        <span aria-hidden className="text-accent">
                          →
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
