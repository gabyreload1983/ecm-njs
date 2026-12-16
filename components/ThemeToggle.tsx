"use client";

import { useEffect, useState } from "react";

type Mode = "system" | "light" | "dark";
const KEY = "theme";
const order: Mode[] = ["system", "light", "dark"];
const labels: Record<Mode, string> = {
  system: "Tema: sistema",
  light: "Tema: claro",
  dark: "Tema: oscuro",
};

// Se inyecta en <head> antes de pintar, para que no haya "flash" de tema claro
export const themeScript = `(function(){try{var m=localStorage.getItem("${KEY}")||"system";var d=m==="dark"||(m==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

function apply(mode: Mode) {
  const dark =
    mode === "dark" ||
    (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    let saved: Mode = "system";
    try {
      saved = (localStorage.getItem(KEY) as Mode) || "system";
    } catch {}
    setMode(saved);
  }, []);

  // Si está en "sistema", sigue los cambios del sistema operativo en vivo
  useEffect(() => {
    if (!mode) return;
    apply(mode);
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode]);

  const next = () => {
    const m = order[(order.indexOf(mode ?? "system") + 1) % order.length];
    try {
      localStorage.setItem(KEY, m);
    } catch {}
    setMode(m);
  };

  const current = mode ?? "system";

  return (
    <button
      type="button"
      onClick={next}
      aria-label={`${labels[current]}. Cambiar`}
      title={labels[current]}
      className={`flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-line/60 hover:text-ink ${className}`}
    >
      {current === "system" && <SystemIcon />}
      {current === "light" && <SunIcon />}
      {current === "dark" && <MoonIcon />}
    </button>
  );
}

const svg = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-[18px] w-[18px]",
  "aria-hidden": true,
};

const SunIcon = () => (
  <svg {...svg}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg {...svg}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
  </svg>
);

const SystemIcon = () => (
  <svg {...svg}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </svg>
);
