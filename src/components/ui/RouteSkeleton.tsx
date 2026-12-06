"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import PageSkeleton from "@/components/ui/PageSkeleton";
import LottieIcon from "@/components/ui/LottieIcon";
import loader from "@/lottie/loader.json";

const MIN_MS = 450; // skeleton tampil sebentar saja, lalu halaman masuk

declare global {
  interface Window {
    __skeleton?: boolean;
  }
}

// Saat berpindah halaman: skeleton langsung muncul, bertahan sebentar, lalu memudar dan halaman masuk dengan animasi bertahap.
export default function RouteSkeleton() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const startedAt = useRef(0);
  const current = useRef(pathname);

  useEffect(() => {
    current.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const begin = () => {
      startedAt.current = performance.now();
      window.__skeleton = true;
      setActive(true);
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === current.current) return;
      begin();
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", begin);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", begin);
    };
  }, []);

  // Halaman baru sudah dirender: tunggu sisa waktu minimum, lalu lepas skeleton.
  useEffect(() => {
    if (!window.__skeleton) return;
    const wait = Math.max(0, MIN_MS - (performance.now() - startedAt.current));
    const t = window.setTimeout(() => {
      window.__skeleton = false;
      setActive(false);
      window.dispatchEvent(new Event("route-ready"));
    }, wait);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-40 overflow-hidden bg-bg pt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <PageSkeleton />
          <LottieIcon data={loader} className="fixed bottom-8 left-1/2 h-16 w-16 -translate-x-1/2" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
