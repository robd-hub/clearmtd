import { JsonLd } from "@/components/json-ld";
import { VideoPlayer } from "@/components/video-player";
import type { SiteVideo as SiteVideoData } from "@/data/videos";
import { videoJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

function lengthLabel(total: number) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/**
 * A short video behind its poster image. Nothing downloads until the visitor
 * presses play, and it never plays on its own. Captions are part of the
 * picture, so the video works with the sound off.
 */
export function SiteVideo({
  video,
  className,
  caption = true,
  wide = false,
}: {
  video: SiteVideoData;
  className?: string;
  /** Set false where the title is already shown beside the video. */
  caption?: boolean;
  /** Let a wide video fill its column instead of stopping at the text width. */
  wide?: boolean;
}) {
  const shape =
    video.width > video.height ? "landscape" : video.width === video.height ? "square" : "portrait";
  return (
    <figure
      className={cn(
        "w-full",
        shape === "landscape" && !wide && "max-w-3xl",
        shape === "square" && "max-w-sm",
        shape === "portrait" && "max-w-[18rem]",
        className,
      )}
    >
      <JsonLd data={videoJsonLd(video)} />
      <VideoPlayer
        id={video.id}
        title={video.title}
        width={video.width}
        height={video.height}
        length={lengthLabel(video.seconds)}
      />
      {caption ? (
        <figcaption className="mt-2 text-sm leading-6 font-medium text-foreground">{video.title}</figcaption>
      ) : null}
    </figure>
  );
}
