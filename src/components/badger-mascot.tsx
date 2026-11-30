import { cn } from "@/lib/utils";

export type BadgerMood = "neutral" | "worried" | "happy" | "cheering";

const moodLabels: Record<BadgerMood, string> = {
  neutral: "The MTDbadger badger, digging",
  worried: "The MTDbadger badger, trotting about looking worried",
  happy: "The MTDbadger badger, strolling along happily",
  cheering: "The MTDbadger badger, hopping for joy",
};

const FUR = "#8d979f";
const DARK = "#1b242c";
const FAR = "#0f151a";
const CREAM = "#f4f0e8";
const SOIL = "#9a7a5a";

function Leg({ x, className, near, claws }: { x: number; className: string; near?: boolean; claws?: boolean }) {
  return (
    <g className={cn("b-leg", className)}>
      <rect x={x} y="68" width="11" height="28" rx="5.5" fill={near ? DARK : FAR} />
      <ellipse cx={x + 7} cy="95" rx="7.5" ry="4" fill={near ? DARK : FAR} />
      {claws ? (
        <g stroke={CREAM} strokeWidth="1.1" strokeLinecap="round" opacity="0.85">
          <path d={`M${x + 11} 95.5l3 1`} />
          <path d={`M${x + 11.5} 97.5l3 .4`} />
        </g>
      ) : null}
    </g>
  );
}

/**
 * The MTDbadger mascot: a side-on cartoon badger whose animation follows its mood.
 * Inline SVG at a fixed size, so it never shifts the layout. Motion is CSS only,
 * plays for a few seconds (and again on hover), and is off for people who
 * prefer reduced motion.
 */
export function BadgerMascot({
  mood = "neutral",
  className,
}: {
  mood?: BadgerMood;
  className?: string;
}) {
  const happyEye = mood === "happy" || mood === "cheering";
  return (
    <svg
      // A new key restarts the animation when the mood changes.
      key={mood}
      viewBox="0 0 170 112"
      width="170"
      height="112"
      role="img"
      aria-label={moodLabels[mood]}
      focusable="false"
      className={cn("badger-mascot block shrink-0 overflow-visible", className)}
      data-mood={mood}
    >
      {/* Ground shadow and, when digging, a little mound of soil */}
      <ellipse className="b-shadow" cx="80" cy="101" rx="52" ry="4" fill={DARK} opacity="0.13" />
      {mood === "neutral" ? (
        <path d="M117 101c4-9 10-12 17-12s13 4 16 12z" fill={SOIL} />
      ) : null}

      <g className="b-whole">
        {/* Far legs and tail, behind the body */}
        <Leg x={48} className="b-leg-bf" />
        <Leg x={96} className="b-leg-ff" />
        <path className="b-tail" d="M36 56c-8-4-15-3-19 1 3 4 10 7 20 8z" fill={FUR} />

        {/* Body: dark underside with a silver back */}
        <path d="M30 64c0-19 20-28 48-28 25 0 40 9 42 24 2 16-15 26-42 26-28 0-48-6-48-22z" fill={DARK} />
        <path d="M30.5 63c1-18 21-26 47.5-26 23 0 39 8 42 23-3 6-9 9-17 10-22 3-52 2-72.5-7z" fill={FUR} />
        <g stroke={DARK} strokeWidth="1.2" strokeLinecap="round" opacity="0.25">
          <path d="M58 44l3 4" />
          <path d="M72 42l3 4" />
          <path d="M86 43l3 4" />
        </g>

        {/* Near legs, in front of the body */}
        <Leg x={40} className="b-leg-bn" near />
        <Leg x={104} className="b-leg-fn" near claws />

        {/* Head */}
        <g className="b-head">
          <path d="M104 46c5-12 20-15 32-8 7 4 13 11 19 17 3 3 2 7-2 8l-21 4c-15 2-27-5-29-15z" fill={CREAM} />
          {/* Black stripe through the eye, from the snout back to the ear */}
          <path d="M152 58c-9-9-19-14-33-14-6 0-10 2-13 5l1 6c4-3 8-4 13-4 11 0 21 4 29 10z" fill={DARK} />
          <circle cx="112" cy="39" r="5.5" fill={DARK} />
          <ellipse cx="155" cy="59.5" rx="3.6" ry="3" fill={DARK} />

          {/* Eye */}
          {happyEye ? (
            <path d="M126.5 50.5q2.5-3 5 0" stroke={CREAM} strokeWidth="1.6" strokeLinecap="round" fill="none" />
          ) : (
            <g className="b-eye">
              <circle cx="129" cy="50" r={mood === "worried" ? 3 : 2.6} fill={CREAM} />
              <circle cx={mood === "worried" ? 129.6 : 130} cy="50.3" r="1.3" fill={DARK} />
            </g>
          )}
          {mood === "worried" ? (
            <path d="M124 43.5l7.5 2.4" stroke={DARK} strokeWidth="1.6" strokeLinecap="round" />
          ) : null}

          {/* Mouth */}
          {mood === "neutral" ? (
            <path d="M146 64.5q-3 1.6-6 .6" stroke={DARK} strokeWidth="1.2" strokeLinecap="round" fill="none" />
          ) : null}
          {mood === "happy" ? (
            <path d="M148 63.5q-4 4-9 1" stroke={DARK} strokeWidth="1.3" strokeLinecap="round" fill="none" />
          ) : null}
          {mood === "worried" ? (
            <path d="M147 65.5q-1.5-1.5-3 0t-3 0" stroke={DARK} strokeWidth="1.2" strokeLinecap="round" fill="none" />
          ) : null}
          {mood === "cheering" ? (
            <g>
              <path d="M149 63c-2 6-9 7-12 2z" fill={DARK} />
              <path d="M140.5 66.4c2 1.4 4.6 1 6-.6-2-.8-4.4-.6-6 .6z" fill="#d9776c" />
            </g>
          ) : null}

          {/* Cheek */}
          {happyEye ? <ellipse cx="139" cy="58.5" rx="3.2" ry="2" fill="#e8a39a" opacity="0.6" /> : null}

          {/* Sweat drops when worried */}
          {mood === "worried" ? (
            <g fill="#7fb3d5">
              <path className="b-sweat" d="M121 28c1.6 2.4 2.6 4 2.6 5.3a2.6 2.6 0 0 1-5.2 0c0-1.3 1-2.9 2.6-5.3z" />
              <path className="b-sweat b-sweat-2" d="M131 31c1.2 1.8 2 3 2 4a2 2 0 0 1-4 0c0-1 .8-2.2 2-4z" />
            </g>
          ) : null}
        </g>
      </g>

      {/* Soil sprayed up out of the hole while digging */}
      {mood === "neutral" ? (
        <g fill={SOIL} className="b-dirt">
          <circle cx="132" cy="92" r="2.6" />
          <circle cx="134" cy="93" r="2" />
          <circle cx="130" cy="94" r="2.2" />
          <circle cx="136" cy="92" r="1.6" />
        </g>
      ) : null}

      {/* Sparkles when cheering */}
      {mood === "cheering" ? (
        <g fill="#e0b043" className="b-sparkles">
          <path d="M22 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
          <path d="M160 14l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" />
          <path d="M92 6l1.3 3.2 3.2 1.3-3.2 1.3L92 15l-1.3-3.2-3.2-1.3 3.2-1.3z" />
        </g>
      ) : null}
    </svg>
  );
}
