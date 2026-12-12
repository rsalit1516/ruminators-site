import type { PublishedSetlist } from "@/types/site";

/** A published setlist as rows of song chips, with coral → between segues. */
export function SetlistRoute({ setlist }: { setlist: PublishedSetlist }) {
  return (
    <div className="flex flex-col gap-5 rounded-[22px] border border-border bg-card p-[30px]">
      <div className="flex flex-wrap justify-between gap-2 border-b border-border pb-4 font-mono text-[13px] text-subtle-foreground">
        <span>{setlist.venue}</span>
        <span>{setlist.date}</span>
      </div>

      {setlist.sets.map((set) => (
        <div key={set.label} className="grid grid-cols-[64px_1fr] items-start gap-3.5">
          <span className="pt-1 font-display text-xl italic text-coral-soft">{set.label}</span>
          <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
            {set.entries.map((entry, i) => (
              <li key={i} className="flex items-center gap-2">
                {entry.isJam ? (
                  <span className="rounded-full border-[1.5px] border-dashed border-sage bg-sage/10 px-3 py-1.5 text-[15px] font-semibold text-sage-soft">
                    {entry.title}
                  </span>
                ) : (
                  <span className="rounded-full bg-chip px-3 py-1.5 text-[15px]">{entry.title}</span>
                )}
                {entry.segueToNext && (
                  <>
                    <span aria-hidden="true" className="font-bold text-primary">→</span>
                    <span className="sr-only">segues into</span>
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
