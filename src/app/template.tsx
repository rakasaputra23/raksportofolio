"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Dipasang ulang di setiap pindah halaman: tirai pemuatan memudar pelan, lalu konten naik halus.
// Animasi tetap berjalan di semua perangkat (tidak ikut pengaturan "reduce motion").
let booted = false;

export default function Template({ children }: { children: React.ReactNode }) {
  // Tirai hanya untuk perpindahan halaman, bukan pemuatan pertama (di server selalu false).
  const [curtain, setCurtain] = useState(() => typeof window !== "undefined" && booted);
  const [delay] = useState(() => (typeof window !== "undefined" && booted ? 0.35 : 0));

  useEffect(() => {
    booted = true;
  }, []);

  return (
    <>
      {curtain && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-bg"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => setCurtain(false)}
        >
          <div className="flex flex-col items-center">
            <span className="load-mark brand-grad grid h-14 w-14 place-items-center rounded-2xl font-mono text-lg font-bold">
              {"</>"}
            </span>
            <div className="mt-5 h-1 w-36 overflow-hidden rounded-full bg-line">
              <div className="load-bar h-full w-2/5 rounded-full bg-gradient-to-r from-primary to-cyan" />
            </div>
          </div>
        </motion.div>
      )}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
