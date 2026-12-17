// Deterministic flakes (no Math.random) so server and client markup match.
const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 4 + ((i * 7) % 5),
  duration: 10 + ((i * 13) % 10),
  delay: -((i * 11) % 18),
  drift: ((i % 5) - 2) * 18,
  opacity: 0.45 + ((i * 3) % 5) / 10,
}));

export function Snowfall({ count = 28 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {FLAKES.slice(0, count).map((f, i) => (
        <span
          key={i}
          className="flake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
