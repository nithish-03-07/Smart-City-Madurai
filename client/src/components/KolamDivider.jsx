// A single-line "kolam" (rangoli) motif — the looping threshold pattern
// drawn each morning across Tamil Nadu, reimagined here as a row of
// identical scalloped arches (echoing the gopuram's own tiered curves).
// The path is generated mathematically so every arch is the same height
// and width, keeping the line perfectly smooth and symmetric end to end —
// no hand-plotted points to drift out of alignment. A bead-like dot marks
// each crest. Rendered as one path so it can "draw" itself on.
function buildKolamPath({ width = 600, baseline = 20, arches = 7, amplitude = 9 }) {
  const span = width / arches; // width of one arch
  // Handle length must stay well under a quarter of the span, or the two
  // control points for a single hump cross over each other in x and the
  // curve pinches into a little loop instead of a clean rounded arch.
  const ctrl = span * 0.22;

  let d = `M0,${baseline}`;
  const dots = [];

  for (let i = 0; i < arches; i++) {
    const startX = i * span;
    const peakX = startX + span / 2;
    const endX = startX + span;
    const peakY = baseline - amplitude;

    d += ` C${startX + ctrl},${baseline} ${peakX - ctrl},${peakY} ${peakX},${peakY}`;
    d += ` C${peakX + ctrl},${peakY} ${endX - ctrl},${baseline} ${endX},${baseline}`;
    dots.push({ x: peakX, y: peakY });
  }

  return { d, dots };
}

export default function KolamDivider({ className = "" }) {
  const { d, dots } = buildKolamPath({ width: 600, baseline: 20, arches: 7, amplitude: 9 });

  return (
    <div className={`kolam-divider ${className}`} role="presentation" aria-hidden="true">
      <svg
        className="kolam-divider-svg"
        viewBox="0 0 600 40"
        preserveAspectRatio="xMidYMid meet"
      >
        <path className="kolam-path" d={d} />
        {dots.map((dot, i) => (
          <circle
            key={i}
            className="kolam-dot"
            cx={dot.x}
            cy={dot.y}
            r="2.6"
            style={{ animationDelay: `${700 + i * 90}ms` }}
          />
        ))}
      </svg>
    </div>
  );
}
