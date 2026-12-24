"use client";
import { useEffect, useState } from "react";
import { Sparkles, Briefcase } from "lucide-react";

export type Theme = "professional" | "neo";
export const THEME_EVENT = "zcode-theme-change";

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "neo" ? "neo" : "professional";
}

export function applyTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("zcode-theme", next); } catch {}
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
}

let flipping = false;

/**
 * Square tiles flip downward in a wave, revealing the new design beneath.
 * Tiles carry the outgoing theme's palette; the theme swaps underneath first.
 */
export function toggleTheme() {
  const from = currentTheme();
  const next: Theme = from === "professional" ? "neo" : "professional";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || flipping) { if (!flipping) applyTheme(next); return; }
  flipping = true;

  const size = window.innerWidth < 640 ? 56 : 72;
  const cols = Math.ceil(window.innerWidth / size);
  const rows = Math.ceil(window.innerHeight / size);
  const overlay = document.createElement("div");
  overlay.className = "tile-flip-overlay";
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  overlay.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

  const frag = document.createDocumentFragment();
  let maxDelay = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tile = document.createElement("div");
      tile.className = `tile-flip-tile tile-from-${from}`;
      const delay = r * 55 + c * 18;
      maxDelay = Math.max(maxDelay, delay);
      tile.style.animationDelay = `${delay}ms`;
      // subtle checker so the grid reads as squared cards
      if ((r + c) % 2 === 0) tile.style.filter = "brightness(0.965)";
      frag.appendChild(tile);
    }
  }
  overlay.appendChild(frag);
  document.body.appendChild(overlay);
  applyTheme(next); // new design revealed as tiles flip away
  window.setTimeout(() => { overlay.remove(); flipping = false; }, maxDelay + 620);
}

function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("professional");
  useEffect(() => {
    setTheme(currentTheme());
    const on = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener(THEME_EVENT, on);
    return () => window.removeEventListener(THEME_EVENT, on);
  }, []);
  return theme;
}

/** Nav toggle — compact pill. */
export function ThemeToggleNav() {
  const theme = useTheme();
  const neo = theme === "neo";
  return (
    <button type="button" onClick={toggleTheme} aria-pressed={neo}
      aria-label={neo ? "Switch to professional design" : "Switch to neobrutalist design"}
      className="chip !min-h-[44px] cursor-pointer" title="Switch design ( / )">
      {neo ? <Briefcase size={15} /> : <Sparkles size={15} />}
      <span className="hidden lg:inline">{neo ? "Professional" : "Neo"}</span>
    </button>
  );
}

/** Big upgrade button at the bottom of the footer, reference-style. */
export function ThemeUpgradeButton() {
  const theme = useTheme();
  const neo = theme === "neo";
  return (
    <div className="text-center">
      <p className="label opacity-70">{neo ? "— Had enough of the bold look? —" : "— One last thing —"}</p>
      <button type="button" onClick={toggleTheme} aria-pressed={neo}
        className="btn btn-gold mt-3 !px-8 !py-4 text-base sm:text-lg cursor-pointer">
        {neo ? <Briefcase size={20} /> : <Sparkles size={20} />}
        {neo ? "RETURN TO PROFESSIONAL" : "ACTIVATE THE NEO UPGRADE"}
      </button>
      <p className="mono text-xs mt-3 opacity-70">TAP TO SWITCH DESIGN · OR HIT <kbd className="border border-current rounded px-1.5 py-0.5">/</kbd></p>
    </div>
  );
}

/** "/" keyboard shortcut, ignored while typing. */
export function ThemeShortcut() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      e.preventDefault();
      toggleTheme();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
