"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The live checker on the embed page. The checker posts its own height, and the
 * frame grows or shrinks to match, so the answer is never cut off.
 */
export function EmbedPreview({ src, title, initialHeight }: { src: string; title: string; initialHeight: number }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(initialHeight);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.source !== frame.current?.contentWindow) return;
      const h = (e.data as { mtdbadgerHeight?: unknown } | null)?.mtdbadgerHeight;
      if (typeof h === "number" && h > 0 && h < 5000) setHeight(Math.ceil(h));
    }
    addEventListener("message", onMessage);
    // The frame can load and post its height before this page is listening, so ask it to measure again.
    // It is on our own site here, so its window is in reach.
    const tool = frame.current?.contentWindow as (Window & { lastHeight?: number }) | null | undefined;
    if (tool && typeof tool.lastHeight === "number") {
      tool.lastHeight = 0;
      tool.dispatchEvent(new Event("resize"));
    }
    return () => removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={frame}
      src={src}
      title={title}
      style={{ height }}
      className="mt-3 w-full rounded-xl border-0"
    />
  );
}
