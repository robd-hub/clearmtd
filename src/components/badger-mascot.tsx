import { cn } from "@/lib/utils";

export type BadgerMood = "neutral" | "worried" | "happy" | "cheering";

const moodLabels: Record<BadgerMood, string> = {
  neutral: "The MTDbadger badger, smiling",
  worried: "The MTDbadger badger, looking worried",
  happy: "The MTDbadger badger, looking happy",
  cheering: "The MTDbadger badger, beaming with joy",
};

const FUR = "#a3acb3";
const DARK = "#1f2930";
const CREAM = "#fbf7f0";
const BLUSH = "#f2a7a0";

/**
 * The MTDbadger mascot: a cute side-profile badger face whose expression
 * follows its mood. Inline SVG at a fixed size, so it never shifts the layout.
 * Motion is CSS only, plays briefly (and again on hover), and is off for
 * people who prefer reduced motion.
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
      viewBox="0 0 120 100"
      width="120"
      height="100"
      role="img"
      aria-label={moodLabels[mood]}
      focusable="false"
      className={cn("badger-mascot block shrink-0 overflow-visible", className)}
      data-mood={mood}
    >
      <g className="b-head">
        {/* Fluffy shoulders */}
        <path
          d="M12 100c0-14 6-24 16-28 3-4 8-5 12-3 4-4 10-4 14-1 5-2 11-1 14 3 9 3 15 13 15 29z"
          fill={FUR}
        />

        {/* Soft outline behind the head and ear */}
        <g stroke={DARK} strokeOpacity="0.2" strokeWidth="3" fill="none">
          <circle cx="40" cy="25" r="12" />
          <circle cx="54" cy="52" r="32" />
          <ellipse cx="88" cy="61" rx="19" ry="14.5" />
        </g>

        {/* Ear */}
        <circle cx="40" cy="25" r="12" fill={CREAM} />
        <circle cx="40.5" cy="25.5" r="9" fill={DARK} />
        <circle cx="41" cy="26.5" r="4" fill={BLUSH} opacity="0.55" />

        {/* Round, chubby head with a short snout */}
        <circle cx="54" cy="52" r="32" fill={CREAM} />
        <ellipse cx="88" cy="61" rx="19" ry="14.5" fill={CREAM} />
        {/* Soft fluff at the cheek */}
        <path d="M34 76q4 6 10 4 3 6 10 3 4 5 10 1 5 3 9-2" stroke={CREAM} strokeWidth="6" strokeLinecap="round" fill="none" />

        {/* Stripe from the snout, through the eye, back to the ear */}
        <path
          d="M101 57c-10-7-22-16-37-21-10-3-18-3-25 0-1 5 0 9 3 13 7-3 15-3 23 0 12 4 23 10 32 15z"
          fill={DARK}
        />

        {/* Nose */}
        <ellipse cx="105" cy="60" rx="6.8" ry="5.6" fill={DARK} />
        <ellipse cx="103.4" cy="58" rx="2.2" ry="1.3" fill="#fff" opacity="0.55" />

        {/* Cheek */}
        <ellipse
          cx="76"
          cy="64"
          rx="6"
          ry="3.6"
          fill={BLUSH}
          opacity={mood === "worried" ? 0 : smiling ? 0.75 : 0.45}
        />

        {/* Eye */}
        {smiling ? (
          <path d="M60 45q5.5-6.5 11 0" stroke={CREAM} strokeWidth="2.6" strokeLinecap="round" fill="none" />
        ) : (
          <g className="b-eye">
            <circle cx="66" cy="43.5" r={mood === "worried" ? 8.2 : 7.8} fill={CREAM} />
            <circle cx={mood === "worried" ? 66.5 : 67.6} cy={mood === "worried" ? 42 : 44} r="5.8" fill="#0d1317" />
            <circle cx={mood === "worried" ? 68.8 : 70} cy={mood === "worried" ? 39.8 : 41.8} r="2.1" fill="#fff" />
            <circle cx={mood === "worried" ? 64.8 : 66} cy={mood === "worried" ? 44.4 : 46.4} r="1" fill="#fff" />
          </g>
        )}
        {mood === "worried" ? (
          <path d="M58 31.5l11 3" stroke={CREAM} strokeWidth="2.2" strokeLinecap="round" />
        ) : null}

        {/* Mouth */}
        {mood === "neutral" ? (
          <path d="M97.5 69.5q-3.5 3-7.5 1" stroke={DARK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        ) : null}
        {mood === "happy" ? (
          <path d="M99 68.5q-4.5 5.5-10.5 1.5" stroke={DARK} strokeWidth="1.9" strokeLinecap="round" fill="none" />
        ) : null}
        {mood === "worried" ? (
          <path d="M98 71.5q-1.8-2-3.6 0t-3.6 0" stroke={DARK} strokeWidth="1.7" strokeLinecap="round" fill="none" />
        ) : null}
        {mood === "cheering" ? (
          <g>
            <path d="M100 67.5c-2 8-11 9-14 2.5z" fill={DARK} />
            <path d="M89 71.5c2.4 2 6 1.8 8-.4-2.6-1.2-5.6-1-8 .4z" fill="#e07f74" />
          </g>
        ) : null}
      </g>

      {/* Sweat drop when worried */}
      {mood === "worried" ? (
        <path
          className="b-sweat"
          d="M84 18c2.4 3.6 3.8 6 3.8 7.8a3.8 3.8 0 0 1-7.6 0c0-1.8 1.4-4.2 3.8-7.8z"
          fill="#8ec1e0"
        />
      ) : null}

      {/* Sparkles when cheering */}
      {mood === "cheering" ? (
        <g fill="#e6b445" className="b-sparkles">
          <path d="M14 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
          <path d="M100 10l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" />
          <path d="M116 34l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" />
        </g>
      ) : null}
    </svg>
  );
}
