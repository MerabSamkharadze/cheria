"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type Clip = {
  src: string;
  poster: string;
  /** Describes the clip for assistive tech; the band's prose carries the message. */
  label: string;
};

/**
 * One of several silent clips, pasted onto the page with the same offset rule
 * and tilt as PastedPhoto. Which one a visitor gets is decided in their
 * browser, so the band is not the same on every visit.
 *
 * **Nothing is requested until the band is nearly in view — not the video,
 * not even the poster.** Both attributes stay unset while `clip` is null, so
 * a visitor who never scrolls that far downloads zero bytes for this section.
 * `rootMargin` starts the fetch a screen early, which is far enough ahead
 * that the poster is already painted by the time the band arrives.
 *
 * Three things here are deliberate and easy to undo by accident:
 *
 * 1. **No `autoplay`.** A browser that sees it ignores `preload="none"` and
 *    fetches during the initial load, which is exactly what this avoids.
 *    Playback starts from the observer instead.
 * 2. **The random pick happens in an effect, never during render.** Picking
 *    during render would differ between the prerender and the client and
 *    break hydration — and under `cacheComponents` the "random" choice would
 *    be baked into the static HTML at build time anyway, so every visitor
 *    would get the same one forever.
 * 3. **`prefers-reduced-motion` is checked before `play()`**, not with CSS:
 *    CSS can hide a video but cannot pause it, and DESIGN.md makes reduced
 *    motion the default branch of every motion utility. Those visitors get
 *    the poster as a still image and no video is ever fetched.
 */
export function PastedLoop({
  clips,
  tilt = false,
  className,
  frameClassName,
}: {
  clips: Clip[];
  tilt?: boolean;
  className?: string;
  frameClassName?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [clip, setClip] = useState<Clip | null>(null);

  useEffect(() => {
    // Picking once is what makes this safe against `clips` changing identity
    // on a re-render: the guard returns before a second clip can be drawn.
    if (clip) return;
    const el = frameRef.current;
    if (!el || clips.length === 0) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setClip(clips[Math.floor(Math.random() * clips.length)]);
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [clips, clip]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !clip) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void el.play().catch(() => {});
  }, [clip]);

  return (
    <figure className={cn(tilt && "tilt", className)}>
      {/* Same two-layer shape as PastedPhoto: `pasted` outside the frame so
          its offset rule is not clipped by `overflow-hidden`. */}
      <div className="pasted">
        <div
          ref={frameRef}
          className={cn("bg-linen relative aspect-product overflow-hidden", frameClassName)}
        >
          <video
            ref={videoRef}
            src={clip?.src}
            poster={clip?.poster}
            aria-label={clip?.label}
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </figure>
  );
}
