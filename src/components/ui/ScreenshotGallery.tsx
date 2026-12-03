"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState, ViewTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import T from "@/components/ui/T";

type Props = {
  slug: string;
  title: string;
  count: number;
  captions?: string[];
  captionsId?: string[];
  sizes?: ({ width: number; height: number } | null)[];
};

export default function ScreenshotGallery({ slug, title, count, captions = [], captionsId = [], sizes = [] }: Props) {
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});
  const [active, setActive] = useState<number | null>(null);

  const items = Array.from({ length: count }, (_, i) => ({
    n: i + 1,
    src: `/images/projects/${slug}/${i + 1}.png`,
    size: sizes[i] ?? null,
    phone: !!sizes[i] && sizes[i]!.height > sizes[i]!.width,
    caption: captions[i] ?? `Screenshot ${i + 1}`,
    captionId: captionsId[i] ?? captions[i] ?? `Tangkapan layar ${i + 1}`,
  }));

  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = active !== null;

  // Saat lightbox terbuka: kunci scroll halaman dan pindahkan fokus, lalu kembalikan.
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const previous = document.activeElement as HTMLElement | null;
    root.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = "";
      previous?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((v) => (v === null ? v : (v % count) + 1));
      if (e.key === "ArrowLeft") setActive((v) => (v === null ? v : v === 1 ? count : v - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, count]);

  const current = items.find((it) => it.n === active);

  return (
    <>
      {/* Screenshot desktop (landscape) dan HP (portrait) dikelompokkan terpisah */}
      <div className="space-y-8">
        {[false, true].map((phone) => {
          const group = items.filter((it) => it.phone === phone);
          if (group.length === 0) return null;
          return (
            <div
              key={String(phone)}
              className={phone ? "flex flex-wrap justify-center gap-5" : group.length === 1 ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"}
            >
              {group.map((it) => {
                const figure = (
                <figure className={phone ? "group w-[calc(50%-0.625rem)] max-w-[15rem]" : "group"}>
                  <button
                    type="button"
                    disabled={failed[it.n]}
                    onClick={() => setActive(it.n)}
                    aria-label={`Enlarge: ${it.caption}`}
                    className={`card-glow block w-full border border-line bg-surface enabled:cursor-zoom-in ${
                      phone ? "rounded-[2rem] p-1.5" : "overflow-hidden rounded-2xl"
                    }`}
                  >
                    <span
                      className={`relative block overflow-hidden ${phone ? "rounded-[1.6rem]" : it.size ? "" : "aspect-[16/10]"}`}
                      style={it.size ? { aspectRatio: `${it.size.width} / ${it.size.height}` } : undefined}
                    >
                      {failed[it.n] ? (
                        <span className="absolute inset-0 grid place-items-center text-xs text-muted">
                          <T en="Screenshot coming soon" id="Tangkapan layar segera hadir" />
                        </span>
                      ) : (
                        <>
                          {!loaded[it.n] && <span aria-hidden className="skeleton" />}
                          <Image
                            src={it.src}
                            alt={`${title} — ${it.caption}`}
                            fill
                            priority={it.n === 1}
                            sizes={phone ? "240px" : count === 1 ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 1024px) 420px, (min-width: 640px) 45vw, 100vw"}
                            className="object-cover object-top"
                            onLoad={() => setLoaded((v) => ({ ...v, [it.n]: true }))}
                            onError={() => setFailed((f) => ({ ...f, [it.n]: true }))}
                          />
                        </>
                      )}
                    </span>
                  </button>
                  <figcaption className="mt-2 px-1 text-center text-xs text-muted">
                    <T en={it.caption} id={it.captionId} />
                  </figcaption>
                </figure>
                );
                // Gambar pertama menjadi tujuan transisi dari kartu proyek.
                return it.n === 1 ? (
                  <ViewTransition key={it.n} name={`project-${slug}`}>
                    {figure}
                  </ViewTransition>
                ) : (
                  <Fragment key={it.n}>{figure}</Fragment>
                );
              })}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActive(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[100] grid place-items-center bg-bg/90 p-4 backdrop-blur-md"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-lg transition hover:border-accent/50"
            >
              ×
            </button>
            <div className="relative h-[80vh] w-[92vw] max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <Image
                src={current.src}
                alt={`${title} — ${current.caption}`}
                fill
                sizes="92vw"
                className="object-contain"
              />
            </div>
            <p className="absolute bottom-5 font-mono text-xs text-muted">
              <T en={current.caption} id={current.captionId} /> · {current.n}/{count}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
