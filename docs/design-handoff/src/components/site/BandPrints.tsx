import Image from "next/image";
import type { BandMember } from "@/types/site";

/** Members as loose prints: slight rotation + vertical stagger (dropped on phones). */
const LAYOUT = [
  { rotate: -4, offset: "sm:mt-0", tint: "#26332b" },
  { rotate: 3, offset: "sm:mt-6", tint: "#262d40" },
  { rotate: -1.5, offset: "sm:mt-0", tint: "#3a2824" },
  { rotate: 5, offset: "sm:mt-8", tint: "#35301f" },
  { rotate: -3.5, offset: "sm:mt-2", tint: "#26332b" },
];

export function BandPrints({ members }: { members: BandMember[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap justify-center gap-x-6 gap-y-7 p-0">
      {members.map((m, i) => {
        const l = LAYOUT[i % LAYOUT.length];
        return (
          <li key={m.name} className={l.offset}>
            <figure
              className="m-0 flex w-[210px] flex-col gap-2.5 bg-print px-2.5 pb-3.5 pt-2.5 shadow-[0_10px_22px_rgb(0_0_0/0.5)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
              style={{ transform: `rotate(${l.rotate}deg)` }}
            >
              <div className="relative aspect-square w-full" style={{ background: l.tint }}>
                {m.photo ? (
                  <Image src={m.photo} alt={m.name} fill sizes="190px" className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                    {m.name.split(" ")[0]}
                  </div>
                )}
              </div>
              {/* Captions sit on the white print, so they use dark ink */}
              <figcaption className="flex flex-col gap-0.5 text-center">
                <span className="font-display text-xl font-bold text-[#17221c]">{m.name}</span>
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#4d5f52]">{m.role}</span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
