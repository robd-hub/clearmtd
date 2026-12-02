import Image from "next/image";
import badgerBust from "@/assets/badger-bust.webp";
import { cn } from "@/lib/utils";

const OUTLINE = "#3b2a20";
const FUR = "#6b6c67";
const FUR_LIGHT = "#8a8b86";

/**
 * The blazer badger holding up a clipboard with a rising bar chart, for the
 * Badger Score and testing pages. The same smiling picture as the mascot, with
 * the clipboard and paws drawn in front. Inline SVG, so it costs one small
 * image that the browser already has, and keeps a fixed aspect ratio.
 */
export function BadgerChart({ className }: { className?: string }) {
  return (
    <span
      className={cn("relative block aspect-[200/206] shrink-0", className)}
      role="img"
      aria-label="The MTDbadger badger, smiling, holding up a clipboard with a rising bar chart"
    >
      <Image
        src={badgerBust}
        alt=""
        sizes="(min-width: 640px) 180px, 140px"
        className="absolute top-0 left-[12.5%] h-auto w-3/4"
      />
      <svg viewBox="0 0 200 206" aria-hidden="true" focusable="false" className="absolute inset-0 size-full">
        <g transform="translate(0 6) rotate(-3 100 150)">
          <rect x="40" y="92" width="120" height="104" rx="7" fill="#b48a60" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="48" y="102" width="104" height="86" rx="3" fill="#fdfaf2" stroke="#8f6a45" strokeWidth="1.2" />
          <rect x="84" y="86" width="32" height="13" rx="4" fill="#c7c9cb" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="100" cy="92" r="2.4" fill={OUTLINE} />
          <path d="M58 176H142" stroke="#8f6a45" strokeWidth="1.6" strokeLinecap="round" />
          <g stroke={OUTLINE} strokeWidth="1.4">
            <rect x="62" y="152" width="14" height="24" rx="2" fill="#7fa79b" />
            <rect x="82" y="140" width="14" height="36" rx="2" fill="#4f7f73" />
            <rect x="102" y="128" width="14" height="48" rx="2" fill="#2f5e55" />
            <rect x="122" y="112" width="14" height="64" rx="2" fill="#e6b445" />
          </g>
          <path
            d="M60 140 84 128 104 116 128 104"
            fill="none"
            stroke={OUTLINE}
            strokeWidth="1.6"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
          <path d="M129 98l6 8-9.5 1z" fill={OUTLINE} />
        </g>
        <g stroke={OUTLINE} strokeWidth="2" strokeLinecap="round">
          <path d="M30 124c-4-10 4-20 16-18 9 1 13 8 12 16-1 9-7 15-16 15-6 0-10-5-12-13z" fill={FUR} />
          <ellipse cx="39" cy="118" rx="6" ry="8" fill={FUR_LIGHT} stroke="none" />
          <path d="M44 112c5 0 9 2 11 5M43 120c5 0 9 2 11 5M43 128c4 0 7 2 9 4" fill="none" strokeWidth="1.5" />
          <path d="M170 120c4-10-4-20-16-18-9 1-13 8-12 16 1 9 7 15 16 15 6 0 10-5 12-13z" fill={FUR} />
          <ellipse cx="161" cy="114" rx="6" ry="8" fill={FUR_LIGHT} stroke="none" />
          <path d="M156 108c-5 0-9 2-11 5M157 116c-5 0-9 2-11 5M157 124c-4 0-7 2-9 4" fill="none" strokeWidth="1.5" />
        </g>
      </svg>
    </span>
  );
}
