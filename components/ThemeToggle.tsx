"use client";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const savedTheme = localStorage.getItem("changa-theme");
    const isDark = savedTheme
      ? savedTheme === "dark"
      : document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", isDark);
    setDark(isDark);
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("changa-theme", next ? "dark" : "light");
  };
  return (
    <button type="button" onClick={toggle}
      className="min-h-11 rounded-[10px] border border-line bg-white px-4 text-[13.5px] font-bold">
      {dark ? "Light mode" : "Dark mode"}
    </button>
  );
}
