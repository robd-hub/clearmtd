import { cn } from "@/lib/utils";

export type BadgerMood = "neutral" | "worried" | "happy" | "cheering";

const moodLabels: Record<BadgerMood, string> = {
  neutral: "The MTDbadger badger in a smart suit, smiling",
  worried: "The MTDbadger badger in a smart suit, looking worried",
  happy: "The MTDbadger badger in a smart suit, looking happy",
  cheering: "The MTDbadger badger in a smart suit, beaming with joy",
};

const FUR = "#fbf7f0";
const STRIPE = "#4a5359";
const EAR = "#5a636a";
const DARK = "#1f2629";
const SUIT = "#2f363c";
const LAPEL = "#252b30";
const WAISTCOAT = "#efe6d6";
const BLUSH = "#f2a7a0";

function Eye({ x, mood }: { x: number; mood: BadgerMood }) {
  if (mood === "happy" || mood === "cheering") {
    return <path d={`M${x - 5} 55q5-6 10 0`} stroke={FUR} strokeWidth="2.6" strokeLinecap="round" fill="none" />;
  }
  const worried = mood === "worried";
  const r = worried ? 5.4 : 4.8;
  return (
    <g className="b-eye">
      <circle cx={x} cy="53" r={r + 1.2} fill="#6d767c" />
      <circle cx={x} cy={worried ? 52.4 : 53} r={r} fill="#0b0f12" />
      <circle cx={x + 1.6} cy={worried ? 50.4 : 51.2} r="1.7" fill="#fff" />
      <circle cx={x - 1.6} cy={worried ? 54.4 : 55} r="0.8" fill="#fff" />
    </g>
  );
}

/**
 * The MTDbadger mascot: a cuddly, plush-style badger head in a smart
 * suit, facing forward. Its expression follows its mood. Inline SVG at a fixed
 * size, so it never shifts the layout. Motion is CSS only, plays briefly (and
 * again on hover), and is off for people who prefer reduced motion.
 */
export function BadgerMascot({
  mood = "neutral",
  className,
}: {
  mood?: BadgerMood;
  className?: string;
}) {
  const smiling = mood === "happy" || mood === "cheering";
  return (
    <svg
      // A new key restarts the animation when the mood changes.
      key={mood}
      viewBox="0 0 120 120"
      width="120"
      height="120"
      role="img"
      aria-label={moodLabels[mood]}
      focusable="false"
      className={cn("badger-mascot block shrink-0 overflow-visible", className)}
      data-mood={mood}
    >
      {/* Suit: dark jacket open over a cream crossover waistcoat */}
      <path d="M12 120c0-19 16-30 48-30s48 11 48 30z" fill={SUIT} />
      <path d="M43 90h34l-4 30H47z" fill={LAPEL} />
      <path d="M45 91c6 8 13 15 22 22l-3 7c-9-6-16-14-21-24z" fill={WAISTCOAT} />
      <path d="M75 91c-6 8-13 15-22 22l3 7c9-6 16-14 21-24z" fill={WAISTCOAT} />
      <circle cx="60" cy="112" r="1.6" fill="#c9bfae" />
      <path d="M41 90l14 25-6 5-15-24z" fill={LAPEL} />
      <path d="M79 90l-14 25 6 5 15-24z" fill={LAPEL} />

      <g className="b-head">
        {/* Ears */}
        <g>
          <circle cx="27" cy="27" r="12.5" fill={EAR} />
          <circle cx="28" cy="28" r="7" fill={FUR} />
          <circle cx="93" cy="27" r="12.5" fill={EAR} />
          <circle cx="92" cy="28" r="7" fill={FUR} />
        </g>

        {/* Soft outline, then the round plush head */}
        <ellipse cx="60" cy="58" rx="39" ry="36" fill="none" stroke={DARK} strokeOpacity="0.18" strokeWidth="3" />
        <ellipse cx="60" cy="58" rx="39" ry="36" fill={FUR} />

        {/* Grey stripes over the eyes, from the ears to the snout */}
        <path d="M29 30c8-7 16-6 19.5 1 2.5 7 4 22 4 33 0 5-5 6-8 2-6-9-14-18-20-26-2-3-1-7 4.5-10z" fill={STRIPE} />
        <path d="M91 30c-8-7-16-6-19.5 1-2.5 7-4 22-4 33 0 5 5 6 8 2 6-9 14-18 20-26 2-3 1-7-4.5-10z" fill={STRIPE} />

        {/* Cheeks */}
        <ellipse cx="34" cy="72" rx="6.5" ry="4" fill={BLUSH} opacity={mood === "worried" ? 0 : smiling ? 0.75 : 0.45} />
        <ellipse cx="86" cy="72" rx="6.5" ry="4" fill={BLUSH} opacity={mood === "worried" ? 0 : smiling ? 0.75 : 0.45} />

        <Eye x={43} mood={mood} />
        <Eye x={77} mood={mood} />

        {/* Worried brows */}
        {mood === "worried" ? (
          <g stroke={FUR} strokeWidth="2.2" strokeLinecap="round">
            <path d="M37 43.5l9-3.5" />
            <path d="M83 43.5l-9-3.5" />
          </g>
        ) : null}

        {/* Nose */}
        <path d="M51 70c0-4 4-6 9-6s9 2 9 6c0 4-5 8-9 8s-9-4-9-8z" fill={DARK} />
        <ellipse cx="57" cy="67.5" rx="2.6" ry="1.4" fill="#fff" opacity="0.45" />

        {/* Mouth */}
        {mood === "neutral" ? (
          <path d="M60 78v2.5m-6 1q3 2.5 6-1q3 3.5 6 1" stroke={DARK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        ) : null}
        {mood === "happy" ? (
          <path d="M60 78v2m-8 0q4 5 8 0q4 5 8 0" stroke={DARK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
        ) : null}
        {mood === "worried" ? (
          <path d="M53 85q1.75-2 3.5 0t3.5 0t3.5 0t3.5 0" stroke={DARK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        ) : null}
        {mood === "cheering" ? (
          <g>
            <path d="M51 80c2 9 16 9 18 0z" fill={DARK} />
            <path d="M54.5 85c3 2.4 8 2.4 11 0-3-1.6-8-1.6-11 0z" fill="#e07f74" />
          </g>
        ) : null}
      </g>

      {/* Sweat drop when worried */}
      {mood === "worried" ? (
        <path
          className="b-sweat"
          d="M101 40c2.4 3.6 3.8 6 3.8 7.8a3.8 3.8 0 0 1-7.6 0c0-1.8 1.4-4.2 3.8-7.8z"
          fill="#8ec1e0"
        />
      ) : null}

      {/* Sparkles when cheering */}
      {mood === "cheering" ? (
        <g fill="#e6b445" className="b-sparkles">
          <path d="M8 46l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
          <path d="M108 8l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" />
          <path d="M114 56l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" />
        </g>
      ) : null}
    </svg>
  );
}
