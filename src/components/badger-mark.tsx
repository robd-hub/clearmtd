import Image from "next/image";
import badgerHead from "@/assets/badger-head.webp";
import { cn } from "@/lib/utils";

/** The MTDbadger header mark: the mascot's head on its own, no circle. Decorative: the brand name sits next to it. */
export function BadgerMark({ className }: { className?: string }) {
  return (
    <Image
      src={badgerHead}
      alt=""
      aria-hidden="true"
      sizes="60px"
      priority
      className={cn("block h-12 w-auto", className)}
    />
  );
}
