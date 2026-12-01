"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  sizes: string;
};

// Gambar cover yang menghilang otomatis jika file belum ada
// (latar gradient di belakangnya tetap terlihat).
export default function CoverImage({ src, alt, sizes }: Props) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  if (failed) return null;

  return (
    <>
      {!loaded && <span aria-hidden className="skeleton" />}
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
    </>
  );
}
