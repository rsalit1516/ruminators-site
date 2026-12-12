import type { CSSProperties } from "react";
import Image from "next/image";
import type { CollagePhoto } from "@/types/site";

type Frame = { style: CSSProperties; rotate: number; tint: string; front?: boolean };

/**
 * Five photo "prints" scattered in a square box, never square to the grid.
 * Positions/sizes are percentages, so the collage scales down intact.
 * Matches reference/home-night.html.
 */
const FRAMES: Frame[] = [
  { style: { left: "4%", top: "6%", width: "50%", aspectRatio: "4 / 5" }, rotate: -6, tint: "#26332b" },
  { style: { right: "2%", top: "0%", width: "44%", aspectRatio: "1 / 1" }, rotate: 4.5, tint: "#262d40" },
  { style: { left: "34%", top: "40%", width: "46%", aspectRatio: "4 / 3" }, rotate: -2, tint: "#3a2824", front: true },
  { style: { left: "0%", bottom: "4%", width: "38%", aspectRatio: "1 / 1" }, rotate: 5, tint: "#35301f" },
  { style: { right: "0%", bottom: "0%", width: "34%", aspectRatio: "3 / 4" }, rotate: -7, tint: "#26332b" },
];

const TAPE = [
  { left: "20%", top: "3%", rotate: -10, color: "rgb(240 200 140 / 0.75)" },
  { right: "14%", top: "-2%", rotate: 8, color: "rgb(200 99 93 / 0.45)" },
  { left: "50%", top: "37%", rotate: -4, color: "rgb(240 200 140 / 0.75)" },
];

export function PhotoCollage({ photos }: { photos: CollagePhoto[] }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[620px]">
      {FRAMES.map((f, i) => {
        const photo = photos[i];
        return (
          <figure
            key={i}
            className="absolute m-0 overflow-hidden border-[10px] border-print transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
            style={{
              ...f.style,
              transform: `rotate(${f.rotate}deg)`,
              background: f.tint,
              boxShadow: f.front ? "0 14px 30px rgb(0 0 0 / 0.55)" : "0 10px 24px rgb(0 0 0 / 0.5)",
            }}
          >
            {photo?.src ? (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 320px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[15px] text-muted-foreground">
                {photo?.label ?? "Photo"}
              </div>
            )}
          </figure>
        );
      })}
      {TAPE.map((t, i) => (
        <div
          key={`tape-${i}`}
          aria-hidden="true"
          className="absolute h-[5%] w-[17%]"
          style={{ left: t.left, right: t.right, top: t.top, transform: `rotate(${t.rotate}deg)`, background: t.color }}
        />
      ))}
    </div>
  );
}
