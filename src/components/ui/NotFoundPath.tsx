"use client";

import { usePathname } from "next/navigation";

// Menampilkan alamat yang gagal dibuka, seperti log server.
export default function NotFoundPath() {
  const path = usePathname();
  return <span className="break-all text-fg">{path}</span>;
}
