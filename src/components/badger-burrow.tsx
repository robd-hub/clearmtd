import Image from "next/image";
import badgerBust from "@/assets/badger-bust.webp";
import { cn } from "@/lib/utils";

/**
 * The blazer badger peeking out of its burrow, for the deadline countdown.
 * The same calm, smiling picture as the mascot, set in a drawn mound of earth.
 * It rises out of the hole once when it appears (CSS only, off for people who
 * prefer reduced motion). Fixed aspect ratio, so no layout shift.
 */
export function BadgerBurrow({ className }: { className?: string }) {
  return (
    <span
      className={cn("badger-burrow relative block aspect-[160/150] shrink-0 overflow-hidden", className)}
      role="img"
      aria-label="The MTDbadger badger, smiling, peeking out of its burrow in a navy blazer"
    >
      <svg viewBox="0 0 160 150" aria-hidden="true" focusable="false" className="absolute inset-0 size-full">
        <path d="M2 150C8 100 38 88 80 88s72 12 78 62Z" fill="#c9a27a" />
        <ellipse cx="80" cy="108" rx="62" ry="14" fill="#4a3526" />
      </svg>
      <Image
        src={badgerBust}
        alt=""
        sizes="120px"
        className="b-rise absolute top-[16%] left-[12.5%] h-auto w-3/4"
      />
      <svg viewBox="0 0 160 150" aria-hidden="true" focusable="false" className="absolute inset-0 size-full">
        <path d="M0 150C3 124 9 108 18 108Q80 136 142 108C151 108 157 124 160 150Z" fill="#b48a60" />
        <path d="M18 108Q80 136 142 108" fill="none" stroke="#8f6a45" strokeWidth="2.5" strokeLinecap="round" />
        <g fill="none" stroke="#5f8f6f" strokeWidth="2" strokeLinecap="round">
          <path d="M14 138l-3-8M18 138l1-9M22 138l4-7" />
          <path d="M136 140l-3-7M140 140l1-9M144 140l4-6" />
        </g>
      </svg>
    </span>
  );
}
