const STARS: [number, number, number][] = [
  [80, 120, 2.2], [210, 60, 1.6], [330, 190, 2.6], [470, 90, 1.8], [590, 230, 2.2],
  [720, 110, 2.8], [860, 200, 1.6], [980, 80, 2.4], [1090, 240, 2], [1140, 120, 1.6],
  [150, 330, 1.8], [420, 380, 2.2], [650, 420, 1.6], [900, 400, 2.4], [1060, 460, 1.8],
  [260, 500, 2], [540, 540, 1.6], [790, 560, 2.2],
];

const ROUTE = "M80 120 L330 190 L470 90 L720 110 L860 200 L1090 240";
const BRANCHES = [
  "M330 190 L420 380 L650 420 L900 400",
  "M720 110 L590 230 L650 420",
  "M150 330 L260 500 L540 540 L790 560",
];

/** Decorative grid + constellation route used behind hero and page headers. */
export function ConstellationBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="bg-grid absolute inset-0 opacity-60 mask-[radial-gradient(ellipse_at_top,black_20%,transparent_72%)]" />
      <div className="absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute top-20 right-[-10%] size-[420px] rounded-full bg-gold/10 blur-3xl" />
      <svg
        viewBox="0 0 1200 640"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        {BRANCHES.map((d) => (
          <path key={d} d={d} fill="none" className="stroke-primary/20" strokeWidth="1" />
        ))}
        <path
          d={ROUTE}
          fill="none"
          className="route-dash stroke-gold/60"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />
        {STARS.map(([x, y, r], i) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={r}
            className={`star-twinkle ${i % 4 === 0 ? "fill-gold" : "fill-primary"}`}
            style={{ animationDelay: `${(i % 6) * 0.6}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
