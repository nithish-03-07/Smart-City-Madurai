// Stylised tiered gopuram silhouette — the site's signature mark.
// Each receding trapezoid tier echoes the stacked towers of Meenakshi Amman
// Temple. Tiers rise into place in sequence (like torches being lit up a
// tower) and carry a slow gold shimmer sweep, the way gilt catches sunlight.
export default function GopuramMark({ tiers = 7, className = "", glow = false }) {
  const bars = Array.from({ length: tiers });
  return (
    <div
      className={`gopuram-mark ${glow ? "gopuram-mark-glow" : ""} ${className}`}
      aria-hidden="true"
    >
      {bars.map((_, i) => {
        // i = 0 is the topmost bar. Widths grow going down so the mark
        // reads as a small block on top, widening to a big base at the
        // bottom — like a real gopuram tower.
        const width = 28 + i * (72 / (tiers - 1 || 1));
        return (
          <span
            key={i}
            className="gopuram-tier"
            style={{
              width: `${width}%`,
              animationDelay: `${i * 70}ms`,
            }}
          />
        );
      })}
    </div>
  );
}
