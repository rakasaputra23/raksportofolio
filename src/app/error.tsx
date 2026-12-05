"use client";

import Link from "next/link";
import T from "@/components/ui/T";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono text-sm text-accent">{"// something went wrong"}</p>
      <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        <T en="Something went wrong" id="Terjadi kesalahan" />
      </h1>
      <p className="mt-4 max-w-md text-muted">
        <T
          en="An unexpected error occurred while loading this page. Please try again."
          id="Terjadi kesalahan tak terduga saat memuat halaman ini. Silakan coba lagi."
        />
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button onClick={reset} className="rounded-full btn-cta px-7 py-3.5 text-sm font-semibold text-[#1a1204] transition hover:-translate-y-0.5">
          <T en="Try again" id="Coba lagi" />
        </button>
        <Link href="/" className="rounded-full btn-sec px-7 py-3.5 text-sm font-medium transition hover:-translate-y-0.5">
          <T en="Back to home" id="Kembali ke beranda" />
        </Link>
      </div>
    </section>
  );
}
