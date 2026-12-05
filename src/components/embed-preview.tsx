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
