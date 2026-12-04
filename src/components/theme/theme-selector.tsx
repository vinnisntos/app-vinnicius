"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type Theme = "claro" | "escuro" | "sistema";
const options = [
  { value: "claro", label: "Claro", icon: Sun },
  { value: "escuro", label: "Escuro", icon: Moon },
  { value: "sistema", label: "Sistema", icon: Monitor },
] as const;

function subscribe(listener: () => void) {
  window.addEventListener("theme-change", listener);
  return () => window.removeEventListener("theme-change", listener);
}

function currentTheme(): Theme {
  const value = document.documentElement.dataset.themePreference;
  return value === "claro" || value === "escuro" ? value : "sistema";
}

function chooseTheme(value: Theme) {
  const root = document.documentElement;
  root.dataset.themePreference = value;
  root.classList.toggle("dark", value === "escuro" || (value === "sistema" && matchMedia("(prefers-color-scheme: dark)").matches));
  document.cookie = `theme=${value}; Max-Age=31536000; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  window.dispatchEvent(new Event("theme-change"));
}

export function ThemeSelector({ compact = false }: { compact?: boolean }) {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => "sistema");
  return <div role="group" aria-label="Tema" className={`flex w-full items-center gap-0.5 rounded-full bg-muted p-1 ${compact ? "text-xs" : "text-sm"}`}>
    {options.map(({ value, label, icon: Icon }) => <button key={value} type="button" aria-pressed={theme === value} onClick={() => chooseTheme(value)} title={label} className={`inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 font-semibold transition-[background-color,color,box-shadow] duration-300 ease-premium ${theme === value ? "bg-surface-solid text-foreground shadow-card" : "text-text-secondary hover:text-foreground"}`}><Icon className="size-4" aria-hidden /><span className={compact ? "sr-only" : undefined}>{label}</span></button>)}
  </div>;
}
