/** Cà Chua mascot: a little tomato wearing a Santa hat. */
export function TomatoSticker({ size = 80, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} aria-hidden>
      <g filter="drop-shadow(0 3px 2px rgb(73 58 50 / .25))">
        {/* white sticker outline */}
        <ellipse cx="60" cy="74" rx="45" ry="41" fill="#fff" />
        <path d="M26 50 L80 4 L96 48 Z" fill="#fff" stroke="#fff" strokeWidth="10" strokeLinejoin="round" />
        {/* tomato */}
        <ellipse cx="60" cy="74" rx="40" ry="36" fill="#D95745" />
        <ellipse cx="44" cy="60" rx="10" ry="6" fill="#fff" opacity=".35" transform="rotate(-25 44 60)" />
        <path d="M22 54 q6 -10 16 -6 q-4 8 -16 6z" fill="#789477" />
        {/* face */}
        <circle cx="47" cy="77" r="4" fill="#493A32" />
        <circle cx="73" cy="77" r="4" fill="#493A32" />
        <circle cx="48.3" cy="75.6" r="1.3" fill="#fff" />
        <circle cx="74.3" cy="75.6" r="1.3" fill="#fff" />
        <path d="M54 86 q6 6 12 0" stroke="#493A32" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="37" cy="86" rx="6" ry="3.5" fill="#F4A193" />
        <ellipse cx="83" cy="86" rx="6" ry="3.5" fill="#F4A193" />
        {/* santa hat */}
        <path d="M32 48 Q50 30 79 9 Q90 28 90 44 Z" fill="#B8412F" />
        <rect x="28" y="40" width="66" height="13" rx="6.5" fill="#FBF5EA" transform="rotate(-5 60 46)" />
        <circle cx="80" cy="9" r="7.5" fill="#FBF5EA" />
      </g>
    </svg>
  );
}
