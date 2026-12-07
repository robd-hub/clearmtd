"use client";

import { Play } from "lucide-react";
import { useState } from "react";

/**
 * Shows the poster with a play button. The video itself only loads, and
 * starts with sound, after the visitor presses play.
 */
export function VideoPlayer({
  id,
  title,
  width,
  height,
  length,
}: {
  id: string;
  title: string;
  width: number;
  height: number;
  length: string;
}) {
  const [playing, setPlaying] = useState(false);
  const frame = "block h-auto w-full overflow-hidden rounded-xl border border-border bg-card";

  if (playing) {
    return (
      <video
        className={frame}
        controls
        autoPlay
        playsInline
        poster={`/videos/${id}.jpg`}
        width={width}
        height={height}
        aria-label={title}
      >
        <source src={`/videos/${id}.mp4`} type="video/mp4" />
        <a href={`/videos/${id}.mp4`}>Download the video</a>
      </video>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className={`group relative cursor-pointer ${frame} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
      aria-label={`Play video: ${title} (${length})`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- a plain poster frame, sized by the video */}
      <img
        src={`/videos/${id}.jpg`}
        alt=""
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
      {height > width ? (
        <span className="absolute inset-x-0 bottom-[6%] flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-base font-semibold text-primary-foreground shadow-lg transition-transform group-hover:scale-105">
            <Play aria-hidden className="size-5 fill-current" />
            Watch <span className="font-medium tabular-nums opacity-80">{length}</span>
          </span>
        </span>
      ) : (
        <>
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-110 sm:size-20">
              <Play aria-hidden className="ml-1 size-7 fill-current sm:size-9" />
            </span>
          </span>
          <span className="absolute right-3 bottom-3 rounded-md bg-foreground/80 px-2 py-0.5 text-xs font-medium text-background tabular-nums">
            {length}
          </span>
        </>
      )}
    </button>
  );
}
