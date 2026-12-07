import { JsonLd } from "@/components/json-ld";
import type { SiteVideo as SiteVideoData } from "@/data/videos";
import { videoJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

function lengthLabel(total: number) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/**
 * A short video with its poster image. Nothing downloads until the visitor
 * presses play, and it never plays on its own. Captions are part of the
 * picture, so the video works with the sound off.
 */
export function SiteVideo({ video, className }: { video: SiteVideoData; className?: string }) {
  const shape =
    video.width > video.height ? "landscape" : video.width === video.height ? "square" : "portrait";
  return (
    <figure
      className={cn(
        "w-full",
        shape === "landscape" && "max-w-3xl",
        shape === "square" && "max-w-sm",
        shape === "portrait" && "max-w-[18rem]",
        className,
      )}
    >
      <JsonLd data={videoJsonLd(video)} />
      <video
        className="block h-auto w-full rounded-xl border border-border bg-card"
        controls
        preload="none"
        playsInline
        poster={`/videos/${video.id}.jpg`}
        width={video.width}
        height={video.height}
        aria-label={video.title}
      >
        <source src={`/videos/${video.id}.mp4`} type="video/mp4" />
        <a href={`/videos/${video.id}.mp4`}>Download the video</a>
      </video>
      <figcaption className="mt-2 text-sm leading-6 text-muted-foreground">
        <span className="font-medium text-foreground">{video.title}</span>{" "}
        <span className="whitespace-nowrap">({lengthLabel(video.seconds)}, captions on screen)</span>
      </figcaption>
    </figure>
  );
}
