"use client";

import { useSyncExternalStore } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";

type Theme = "dark" | "light";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getSnapshot = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const getServerSnapshot = (): Theme => "dark";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f5f8fd" : "#080d19");
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // localStorage bisa dinonaktifkan: pilihan tetap berlaku untuk sesi ini.
  }
}

// Tombol ganti tema terang/gelap. Pilihan awal mengikuti perangkat, lalu tersimpan.
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const label = next === "light" ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      type="button"
      onClick={() => applyTheme(next)}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-line text-sm text-fg transition hover:border-accent/60 hover:text-accent"
    >
      {theme === "dark" ? <FaSun aria-hidden /> : <FaMoon aria-hidden />}
    </button>
  );
}
