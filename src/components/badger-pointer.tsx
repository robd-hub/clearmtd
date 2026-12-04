import Image from "next/image";
import badgerBust from "@/assets/badger-bust.webp";
import { cn } from "@/lib/utils";

const OUTLINE = "#3b2a20";
const WOOD = "#8f6a45";
const GREEN = "#2f5e55";

/**
 * The blazer badger pointing at a rising line graph on an easel, for the
 * comparison pages. The same smiling picture as the mascot, with the easel,
 * pointer and paw drawn around it. Inline SVG with a fixed aspect ratio.
 */
export function BadgerPointer({ className }: { className?: string }) {
  return (
    <span
      className={cn("relative block aspect-[300/190] shrink-0", className)}
      role="img"
      aria-label="The MTDbadger badger, smiling, pointing at a rising graph on an easel"
    >
      <svg viewBox="0 0 300 190" aria-hidden="true" focusable="false" className="absolute inset-0 size-full">
        <path d="M170 150l-12 38M262 150l12 38M216 150v36" fill="none" stroke={WOOD} strokeWidth="4" strokeLinecap="round" />
        <rect x="134" y="14" width="160" height="138" rx="7" fill="#b48a60" stroke={OUTLINE} strokeWidth="2.2" />
        <rect x="142" y="22" width="144" height="122" rx="3" fill="#fdfaf2" stroke={WOOD} strokeWidth="1.2" />
        <path d="M156 50H276M156 78H276M156 106H276" stroke="#d9d2c2" strokeWidth="1" />
        <path d="M156 132H278M156 132V36" fill="none" stroke={WOOD} strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M158 92 184 78 208 82 232 60 258 40"
          fill="none"
          stroke={GREEN}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g fill="#fdfaf2" stroke={GREEN} strokeWidth="2">
          <circle cx="184" cy="78" r="3.4" />
          <circle cx="208" cy="82" r="3.4" />
          <circle cx="232" cy="60" r="3.4" />
        </g>
        <path
          d="M259 28l3.2 6.6 7.2 1-5.2 5 1.3 7.2-6.5-3.4-6.5 3.4 1.3-7.2-5.2-5 7.2-1z"
          fill="#e6b445"
          stroke={OUTLINE}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <Image
        src={badgerBust}
        alt=""
        sizes="(min-width: 640px) 160px, 120px"
        className="absolute top-[30%] left-0 h-auto w-1/2"
      />
      <svg viewBox="0 0 300 190" aria-hidden="true" focusable="false" className="absolute inset-0 size-full">
        <path d="M138 150 250 50" stroke={OUTLINE} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M138 150 250 50" stroke="#a8794e" strokeWidth="3" strokeLinecap="round" />
        <circle cx="251" cy="49" r="2.6" fill={OUTLINE} />
        <g stroke={OUTLINE} strokeWidth="2" strokeLinecap="round">
          <path d="M124 160c-5-9 1-20 12-20 10 0 15 7 14 15-1 9-8 14-15 14-5 0-9-3-11-9z" fill="#6b6c67" />
          <ellipse cx="134" cy="150" rx="5" ry="6" fill="#8a8b86" stroke="none" />
          <path d="M138 146c4 1 7 4 8 7M135 153c4 1 7 4 8 7M132 160c3 1 6 3 7 6" fill="none" strokeWidth="1.5" />
        </g>
      </svg>
    </span>
  );
}
