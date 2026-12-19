import { getLandDots, MAP_HEIGHT, MAP_WIDTH } from "@/lib/geo/world";

/** Dotted world map, rendered on the server. Overlays use the same viewBox. */
export function WorldMapBase({ className }: { className?: string }) {
  const dots = getLandDots();
  return (
    <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} className={className} aria-hidden="true" focusable="false">
      <g fill="#c9dbea">
        {dots.map((dot) => (
          <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={2.6} />
        ))}
      </g>
    </svg>
  );
}
