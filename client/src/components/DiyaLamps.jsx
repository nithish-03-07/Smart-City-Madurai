// A scattering of small diya (oil lamp) flames that flicker softly behind
// the hero copy — a quiet nod to temple-tower lamp rows, kept subtle so it
// reads as ambience rather than decoration for its own sake.
const lamps = [
  { top: "12%", left: "8%", size: 1, delay: "0s" },
  { top: "68%", left: "5%", size: 0.7, delay: "0.6s" },
  { top: "20%", left: "92%", size: 0.85, delay: "0.3s" },
  { top: "72%", left: "94%", size: 1, delay: "0.9s" },
  { top: "42%", left: "2%", size: 0.6, delay: "1.2s" },
  { top: "48%", left: "97%", size: 0.65, delay: "0.15s" },
];

export default function DiyaLamps() {
  return (
    <div className="diya-field" aria-hidden="true">
      {lamps.map((lamp, i) => (
        <span
          key={i}
          className="diya"
          style={{
            top: lamp.top,
            left: lamp.left,
            transform: `scale(${lamp.size})`,
            animationDelay: lamp.delay,
          }}
        >
          <span className="diya-flame" />
          <span className="diya-base" />
        </span>
      ))}
    </div>
  );
}
