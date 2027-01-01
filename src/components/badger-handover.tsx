import Image from "next/image";
import badgerBust from "@/assets/badger-bust.webp";
import { cn } from "@/lib/utils";

const OUTLINE = "#3b2a20";
const FUR = "#6b6c67";
const FUR_LIGHT = "#8a8b86";

/**
 * The blazer badger holding a folder with a ticked spreadsheet poking out, for
 * the "file it for me" page. The same smiling picture as the mascot, with the
 * folder and paws drawn in front, like BadgerChart.
 */
export function BadgerHandover({ className }: { className?: string }) {
  return (
    <span
      className={cn("relative block aspect-[200/206] shrink-0", className)}
      role="img"
      aria-label="The MTDbadger badger, smiling, holding a folder with a finished spreadsheet in it"
    >
      <Image
        src={badgerBust}
        alt=""
        sizes="(min-width: 640px) 180px, 140px"
        className="absolute top-0 left-[12.5%] h-auto w-3/4"
      />
      <svg viewBox="0 0 200 206" aria-hidden="true" focusable="false" className="absolute inset-0 size-full">
        <g transform="rotate(-3 100 150)">
          <path d="M40 118q0-6 6-6h30l9 9h69q6 0 6 6v50H40z" fill="#c9973a" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="52" y="101" width="96" height="70" rx="3" fill="#fdfaf2" stroke={OUTLINE} strokeWidth="1.6" />
          <rect x="52" y="101" width="96" height="12" rx="3" fill="#2f5e55" />
          <path d="M52 124h96M52 135h96M84 113v40M116 113v40" stroke="#b9c9c1" strokeWidth="1.4" />
          <path d="M36 146q0-6 6-6h116q6 0 6 6l-4 46q0 6-6 6H46q-6 0-6-6z" fill="#e6b445" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="100" cy="169" r="15" fill="#2f5e55" stroke={OUTLINE} strokeWidth="1.8" />
          <path d="M92.500 169.500l5.500 5.500 10-11" fill="none" stroke="#fdfaf2" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g stroke={OUTLINE} strokeWidth="2" strokeLinecap="round">
          <path d="M26 166c-4-10 4-20 16-18 9 1 13 8 12 16-1 9-7 15-16 15-6 0-10-5-12-13z" fill={FUR} />
          <ellipse cx="35" cy="160" rx="6" ry="8" fill={FUR_LIGHT} stroke="none" />
          <path d="M40 154c5 0 9 2 11 5M39 162c5 0 9 2 11 5M39 170c4 0 7 2 9 4" fill="none" strokeWidth="1.5" />
          <path d="M174 160c4-10-4-20-16-18-9 1-13 8-12 16 1 9 7 15 16 15 6 0 10-5 12-13z" fill={FUR} />
          <ellipse cx="165" cy="154" rx="6" ry="8" fill={FUR_LIGHT} stroke="none" />
          <path d="M160 148c-5 0-9 2-11 5M161 156c-5 0-9 2-11 5M161 164c-4 0-7 2-9 4" fill="none" strokeWidth="1.5" />
        </g>
      </svg>
    </span>
  );
}
