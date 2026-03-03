import type { CaptionResult } from "./types";

const HISTORY_KEY = "glamour-caption-history";
const ARTISTS_KEY = "glamour-saved-artists";
const MAX_HISTORY = 20;

function safeGetItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSetItem(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage full or unavailable — silently ignore
  }
}

export function getHistory(): CaptionResult[] {
  return safeGetItem<CaptionResult[]>(HISTORY_KEY, []);
}

export function saveToHistory(result: CaptionResult): CaptionResult[] {
  const current = getHistory();
  const updated = [result, ...current].slice(0, MAX_HISTORY);
  safeSetItem(HISTORY_KEY, updated);
  return updated;
}

export function clearHistory(): void {
  safeSetItem(HISTORY_KEY, []);
}

export function getSavedArtists(): string[] {
  return safeGetItem<string[]>(ARTISTS_KEY, []);
}

export function addArtist(name: string): string[] {
  const current = getSavedArtists();
  if (current.includes(name)) return current;
  const updated = [...current, name].sort();
  safeSetItem(ARTISTS_KEY, updated);
  return updated;
}

export function removeArtist(name: string): string[] {
  const current = getSavedArtists();
  const updated = current.filter((a) => a !== name);
  safeSetItem(ARTISTS_KEY, updated);
  return updated;
}
