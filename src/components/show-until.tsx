"use client";

import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { ukDate } from "@/lib/deadlines";

function noop() {
  return () => {};
}

/**
 * Shows its children up to and including `date` ("YYYY-MM-DD", UK time), then
 * hides them in the browser. The pages are static, so this keeps a dated note
 * from showing after its day even if the site has not been rebuilt.
 */
export function ShowUntil({ date, children }: { date: string; children: ReactNode }) {
  const expired = useSyncExternalStore(
    noop,
    () => ukDate(Date.now()) > date,
    () => false,
  );
  return expired ? null : children;
}
