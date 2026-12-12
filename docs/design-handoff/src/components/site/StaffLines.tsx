/**
 * A curving music staff: N parallel copies of one path, offset vertically.
 * The middle line is coral and thicker; the rest are sage and faint.
 * Purely decorative. Stretches to fill its (absolutely positioned) box.
 */
type StaffLinesProps = {
  /** SVG path in the viewBox's coordinates */
  d: string;
  viewBox?: string;
  /** Number of lines (5 = full staff, 3 = accent) */
  lines?: 3 | 5;
  /** Vertical gap between lines in viewBox units */
  gap?: number;
  /** Draw the lines in on load */
  animate?: boolean;
  /** Override colors (e.g. on the forest booking band) */
  outerColor?: string;
  centerColor?: string;
  outerOpacity?: number;
  className?: string;
};

export function StaffLines({
  d,
  viewBox = "0 0 1440 860",
  lines = 5,
  gap = 14,
  animate = false,
  outerColor = "var(--sage)",
  centerColor = "var(--primary)",
  outerOpacity = 0.55,
  className = "",
}: StaffLinesProps) {
  const middle = Math.floor(lines / 2);
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="none"
      fill="none"
      strokeLinecap="round"
      className={`pointer-events-none ${animate ? "staff-draw" : ""} ${className}`}
    >
      {Array.from({ length: lines }, (_, i) => {
        const isCenter = i === middle;
        return (
          <path
            key={i}
            d={d}
            transform={`translate(0 ${i * gap})`}
            stroke={isCenter ? centerColor : outerColor}
            strokeWidth={isCenter ? 2.4 : 1.4}
            opacity={isCenter ? 1 : outerOpacity}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

/** Paths used on the homepage (viewBox units). */
export const STAFF_PATHS = {
  hero: "M-20 760 C 220 760, 360 680, 560 712 S 820 800, 980 600 S 1180 180, 1460 240",
  band: "M-20 260 C 200 120, 420 320, 720 200 S 1180 80, 1460 220",
  booking: "M-20 300 C 260 300, 380 120, 620 150 S 980 320, 1160 200 S 1360 60, 1460 80",
};

/** Note heads that ride the hero staff. Positions are % of the hero box. */
export function StaffNotes() {
  const notes = [
    { left: "17%", top: "88.6%", fill: "var(--foreground)" },
    { left: "30%", top: "84.5%", fill: "var(--primary)" },
    { left: "44%", top: "86.6%", fill: "var(--foreground)" },
    { left: "56%", top: "90.4%", hollow: true },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {notes.map((n, i) => (
        <svg
          key={i}
          width="22"
          height="16"
          viewBox="0 0 22 16"
          className="absolute"
          style={{ left: n.left, top: n.top }}
        >
          <ellipse
            cx="11"
            cy="8"
            rx="9"
            ry="6"
            transform="rotate(-20 11 8)"
            fill={n.hollow ? "none" : n.fill}
            stroke={n.hollow ? "var(--foreground)" : undefined}
            strokeWidth={n.hollow ? 2.2 : undefined}
          />
        </svg>
      ))}
    </div>
  );
}
