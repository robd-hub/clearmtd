import { cn } from "@/lib/utils";

export type BadgerMood = "neutral" | "worried" | "happy" | "cheering";

const moodLabels: Record<BadgerMood, string> = {
  neutral: "The MTDbadger badger, looking curious",
  worried: "The MTDbadger badger, looking worried",
  happy: "The MTDbadger badger, smiling",
  cheering: "The MTDbadger badger, cheering with its paws up",
};

const BODY = "#3b4651";
const DARK = "#1b242c";
const CREAM = "#f4f0e8";

/**
 * The MTDbadger mascot: the header badger with a body and a few moods.
 * Inline SVG with a fixed size, so it never shifts the layout. Motion is CSS
 * only and switched off for people who prefer reduced motion.
 */
export function BadgerMascot({
  mood = "neutral",
  className,
}: {
  mood?: BadgerMood;
  className?: string;
}) {
  const eyesClosed = mood === "cheering";
  return (
    <svg
      // A new key replays the small "pop" when the mood changes.
      key={mood}
      viewBox="0 0 120 120"
      width="120"
      height="120"
      role="img"
      aria-label={moodLabels[mood]}
      focusable="false"
      className={cn("badger-mascot block shrink-0", className)}
      data-mood={mood}
    >
      {/* Ground shadow */}
      <ellipse cx="60" cy="116" rx="34" ry="3.5" fill={DARK} opacity="0.12" />

      {/* Arms, raised when cheering */}
      {mood === "cheering" ? (
        <g className="badger-arms" stroke={BODY} strokeWidth="11" strokeLinecap="round" fill="none">
          <path d="M38 98 L20 62" />
          <path d="M82 98 L100 62" />
        </g>
      ) : null}

      {/* Body */}
      <path d="M24 118c0-22 15-36 36-36s36 14 36 36z" fill={BODY} />

      {/* Paws */}
      {mood === "cheering" ? (
        <g fill={DARK}>
          <circle cx="19" cy="60" r="7" />
          <circle cx="101" cy="60" r="7" />
        </g>
      ) : (
        <g fill={DARK}>
          <ellipse cx="46" cy="114" rx="9" ry="5" />
          <ellipse cx="74" cy="114" rx="9" ry="5" />
        </g>
      )}

      {/* Head, drawn on the same 40-unit grid as the header mark */}
      <g transform="translate(10 0) scale(2.5)">
        <circle cx="10.5" cy="12" r="4" fill={DARK} />
        <circle cx="29.5" cy="12" r="4" fill={DARK} />
        <path d="M8 16c0-6 5-8.5 12-8.5S32 10 32 16v4c0 7.5-7 13.5-12 13.5S8 27.5 8 20z" fill={CREAM} />
        <path d="M12.2 10.6c1.8-1 3.6-1.2 5-.8l1.6 15.4c-.6 1.4-2.6 1.6-3.6.4L12.2 17z" fill={DARK} />
        <path d="M27.8 10.6c-1.8-1-3.6-1.2-5-.8l-1.6 15.4c.6 1.4 2.6 1.6 3.6.4l3-9.2z" fill={DARK} />

        {/* Cheeks */}
        {mood === "happy" || mood === "cheering" ? (
          <g fill="#e8a39a" opacity="0.55">
            <ellipse cx="11.6" cy="24.4" rx="1.8" ry="1.1" />
            <ellipse cx="28.4" cy="24.4" rx="1.8" ry="1.1" />
          </g>
        ) : null}

        {/* Brows */}
        {mood === "worried" ? (
          <g stroke={CREAM} strokeWidth="0.8" strokeLinecap="round">
            <path d="M14 17.2 L17.2 16.1" />
            <path d="M26 17.2 L22.8 16.1" />
          </g>
        ) : null}

        {/* Eyes */}
        {eyesClosed ? (
          <g stroke={CREAM} strokeWidth="0.9" strokeLinecap="round" fill="none">
            <path d="M14.3 19.8q1.3-1.7 2.6 0" />
            <path d="M23.1 19.8q1.3-1.7 2.6 0" />
          </g>
        ) : (
          <g className="badger-eyes" fill={CREAM}>
            <circle cx="15.6" cy="19.4" r={mood === "worried" ? 1.5 : 1.3} />
            <circle cx="24.4" cy="19.4" r={mood === "worried" ? 1.5 : 1.3} />
          </g>
        )}

        {/* Nose */}
        <ellipse cx="20" cy="29.2" rx="2.6" ry="1.9" fill={DARK} />

        {/* Mouth */}
        {mood === "neutral" ? (
          <path d="M18.2 31.6q1.8 1.3 3.6 0" stroke={DARK} strokeWidth="0.7" strokeLinecap="round" fill="none" />
        ) : null}
        {mood === "happy" ? (
          <path d="M17.4 31.2q2.6 2.4 5.2 0" stroke={DARK} strokeWidth="0.8" strokeLinecap="round" fill="none" />
        ) : null}
        {mood === "worried" ? (
          <path d="M17.8 32.4q1.1-.9 2.2 0t2.2 0" stroke={DARK} strokeWidth="0.7" strokeLinecap="round" fill="none" />
        ) : null}
        {mood === "cheering" ? (
          <g>
            <path d="M17.3 31q2.7 3.6 5.4 0z" fill={DARK} />
            <path d="M18.6 32.6q1.4 1 2.8 0q-1.4-.7-2.8 0z" fill="#d9776c" />
          </g>
        ) : null}

        {/* Sweat drop */}
        {mood === "worried" ? (
          <path
            className="badger-sweat"
            d="M33.6 12.4c.9 1.4 1.5 2.3 1.5 3.1a1.5 1.5 0 0 1-3 0c0-.8.6-1.7 1.5-3.1z"
            fill="#7fb3d5"
          />
        ) : null}
      </g>
    </svg>
  );
}
