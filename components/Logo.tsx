// The "K" mark from khalvai.com, in one color like the original.
export function Logo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 290 285" className={className} aria-hidden>
      <g className="fill-foreground">
        <polygon points="0,0 44,0 44,285 0,285" />
        <polygon points="155,0 219,0 62,158 62,100" />
        <polygon points="96,149 228,285 160,285 62,180" />
      </g>
      <g className="fill-foreground">
        <polygon points="110,133 235,39 245,54 120,148" />
        <polygon points="120,153 273,117 277,135 124,171" />
        <polygon points="138,172 290,172 290,190 138,190" />
      </g>
    </svg>
  );
}
