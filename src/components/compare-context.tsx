"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { resolveProviderId } from "@/data/providers";

const STORAGE_KEY = "mtdbadger-compare";
const MAX_COMPARE = 3;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readRaw() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(STORAGE_KEY) ?? "";
}

function getServerSnapshot() {
  return "";
}

function sanitise(value: unknown) {
  if (!Array.isArray(value)) return [];
  const ids = value
    .filter((item): item is string => typeof item === "string")
    .map(resolveProviderId)
    .filter((item): item is string => item !== null);
  return Array.from(new Set(ids)).slice(0, MAX_COMPARE);
}

function parse(raw: string) {
  if (!raw) return [];
  try {
    return sanitise(JSON.parse(raw) as unknown);
  } catch {
    return [];
  }
}

function write(ids: string[]) {
  const unique = Array.from(new Set(ids)).slice(0, MAX_COMPARE);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(unique));
  emit();
}

type CompareContextValue = {
  ids: string[];
  toggle: (id: string) => void;
  remove: (id: string) => void;
  setIds: (ids: string[]) => void;
  clear: () => void;
  has: (id: string) => boolean;
  limitMessage: string | null;
};

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, readRaw, getServerSnapshot);
  const ids = useMemo(() => parse(raw), [raw]);
  const [limitMessage, setLimitMessage] = useState<string | null>(null);

  const setIds = useCallback((next: string[]) => {
    setLimitMessage(null);
    write(next);
  }, []);

  const toggle = useCallback((id: string) => {
    const current = parse(readRaw());
    if (current.includes(id)) {
      setLimitMessage(null);
      write(current.filter((item) => item !== id));
      return;
    }
    if (current.length >= MAX_COMPARE) {
      setLimitMessage("A comparison holds 3 tools. Remove one to add another.");
      return;
    }
    setLimitMessage(null);
    write([...current, id]);
  }, []);

  const remove = useCallback((id: string) => {
    setLimitMessage(null);
    write(parse(readRaw()).filter((item) => item !== id));
  }, []);

  const clear = useCallback(() => {
    setLimitMessage(null);
    write([]);
  }, []);

  const value = useMemo<CompareContextValue>(
    () => ({
      ids,
      toggle,
      remove,
      setIds,
      clear,
      has: (id: string) => ids.includes(id),
      limitMessage,
    }),
    [ids, toggle, remove, setIds, clear, limitMessage],
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const value = useContext(CompareContext);
  if (!value) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return value;
}
