import Image from "next/image";
import badgerMark from "@/assets/badger-mark.webp";
import { cn } from "@/lib/utils";

/** The MTDbadger mark: the mascot's head in a green circle. Decorative: the brand name sits next to it. */
export function BadgerMark({ className }: { className?: string }) {
  return (
    <Image
      src={badgerMark}
      alt=""
      aria-hidden="true"
      sizes="40px"
      priority
      className={cn("block rounded-full", className)}
    />
  );
}
