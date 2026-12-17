/** Small hand-drawn-style Christmas decorations (pure SVG, decorative only). */

export function FairyLights() {
  const colors = ["#E8C878", "#D95745", "#789477", "#A8B8C9"];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-12 overflow-hidden">
      <div className="absolute inset-x-0 top-2 border-t-2 border-dashed border-cocoa/25" />
      <div className="flex justify-around px-2">
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            className="twinkle block h-4 w-3 rounded-full"
            style={{
              background: colors[i % colors.length],
              boxShadow: `0 0 10px 2px ${colors[i % colors.length]}88`,
              animationDelay: `${(i % 4) * 0.6}s`,
              marginTop: i % 2 ? 14 : 6,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function TreeSticker({ size = 90, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 120" className={className} aria-hidden>
      <rect x="44" y="96" width="12" height="16" rx="3" fill="#493A32" />
      <path d="M50 14 L82 56 H18 Z" fill="#789477" />
      <path d="M50 36 L90 84 H10 Z" fill="#6A8569" />
      <path d="M50 58 L94 102 H6 Z" fill="#789477" />
      <circle cx="38" cy="70" r="4" fill="#D95745" />
      <circle cx="62" cy="80" r="4" fill="#E8C878" />
      <circle cx="50" cy="48" r="3.5" fill="#A8B8C9" />
      <circle cx="30" cy="94" r="4" fill="#E8C878" />
      <circle cx="72" cy="96" r="4" fill="#D95745" />
      <path d="M50 2 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#E8C878" />
    </svg>
  );
}

export function GiftBox({ size = 120, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} aria-hidden>
      <rect x="18" y="54" width="84" height="58" rx="6" fill="#D95745" />
      <rect x="54" y="54" width="12" height="58" fill="#E8C878" />
      <rect x="12" y="38" width="96" height="18" rx="5" fill="#B8412F" />
      <rect x="54" y="38" width="12" height="18" fill="#E8C878" />
      <ellipse cx="47" cy="30" rx="14" ry="8" fill="none" stroke="#E8C878" strokeWidth="6" transform="rotate(-20 47 30)" />
      <ellipse cx="73" cy="30" rx="14" ry="8" fill="none" stroke="#E8C878" strokeWidth="6" transform="rotate(20 73 30)" />
      <circle cx="60" cy="36" r="6" fill="#E8C878" />
    </svg>
  );
}

export function FilmCamera({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" className={className} aria-hidden>
      <rect x="70" y="14" width="60" height="24" rx="6" fill="#EDE0C8" stroke="#493A32" strokeWidth="3" />
      <circle cx="42" cy="26" r="8" fill="#D95745" stroke="#493A32" strokeWidth="3" />
      <rect x="10" y="30" width="180" height="100" rx="18" fill="#3A2E28" stroke="#493A32" strokeWidth="3" />
      <path d="M10 48 a18 18 0 0 1 18 -18 h144 a18 18 0 0 1 18 18 v10 H10z" fill="#EDE0C8" stroke="#493A32" strokeWidth="3" />
      <rect x="148" y="36" width="28" height="14" rx="3" fill="#E8C878" stroke="#493A32" strokeWidth="2" />
      <text x="22" y="49" fontSize="11" fontWeight="700" fill="#493A32" fontFamily="monospace">DEC·24</text>
      <circle cx="100" cy="86" r="38" fill="#EDE0C8" stroke="#493A32" strokeWidth="3" />
      <circle cx="100" cy="86" r="29" fill="#2B221D" />
      <circle cx="100" cy="86" r="18" fill="#4B5A6A" />
      <circle cx="92" cy="78" r="6" fill="#fff" opacity=".55" />
      <circle cx="108" cy="94" r="2.5" fill="#fff" opacity=".35" />
    </svg>
  );
}
