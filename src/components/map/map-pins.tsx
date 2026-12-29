import { MAP_HEIGHT, MAP_WIDTH, type MapPoint } from "@/lib/geo/types";
import { cn } from "@/lib/utils";

interface MapPinsProps {
  points: MapPoint[];
  /** Number of providers per area id; areas without providers are left out */
  counts: Record<string, number>;
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
  /** Accessible name of the map, already translated */
  label: string;
}

const FONT_SIZE = 17;

/**
 * Pin overlay in map coordinates: one numbered pin per area, with its name beside it.
 * Names are hidden on small screens, where they would be too small to read.
 * Has no state of its own, so it renders on the server and inside the interactive directory alike.
 */
export function MapPins({ points, counts, activeId, onSelect, className, label }: MapPinsProps) {
  const visible = points.filter((point) => point.kind === "office" || counts[point.id]);
  return (
    <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} className={cn("absolute inset-0 size-full overflow-visible", className)} role={onSelect ? "group" : "img"} aria-label={label}>
      {visible.map((point) =>
        point.x === point.origin.x && point.y === point.origin.y ? null : (
          <g key={point.id} aria-hidden="true">
            <line x1={point.origin.x} y1={point.origin.y} x2={point.x} y2={point.y} stroke="#5A6B7B" strokeWidth={1.25} />
            <circle cx={point.origin.x} cy={point.origin.y} r={3} fill="#5A6B7B" />
          </g>
        ),
      )}
      {visible.map((point) => {
        const office = point.kind === "office";
        const active = point.id === activeId;
        const count = counts[point.id];
        const width = point.label.length * FONT_SIZE * 0.55 + 20;
        const labelX = point.side === "right" ? point.x + 19 : point.x - 19 - width;
        const content = (
          <>
            <title>{office ? point.label : `${point.label}: ${count}`}</title>
            <g className="max-md:hidden">
              <rect x={labelX} y={point.y - 13} width={width} height={26} rx={13} fill={active ? "#003767" : "#fff"} stroke="#DCE6EF" />
              <text x={labelX + width / 2} y={point.y + 6} fontSize={FONT_SIZE} fontWeight={600} textAnchor="middle" fill={active ? "#fff" : "#003767"}>
                {point.label}
              </text>
            </g>
            {office ? (
              <rect x={point.x - 9} y={point.y - 9} width={18} height={18} rx={4} fill="#9DAC20" stroke="#fff" strokeWidth={2} />
            ) : (
              <>
                <circle cx={point.x} cy={point.y} r={15} fill={active ? "#003767" : "#0081C5"} stroke="#fff" strokeWidth={2} className="max-md:[r:18px]" />
                <text x={point.x} y={point.y + 5} fontSize={15} fontWeight={700} textAnchor="middle" fill="#fff" className="max-md:text-[22px] max-md:[transform:translateY(3px)]">
                  {count}
                </text>
              </>
            )}
          </>
        );
        return onSelect && !office ? (
          <g
            key={point.id}
            role="button"
            tabIndex={0}
            aria-label={`${point.label}: ${count}`}
            aria-pressed={active}
            className="cursor-pointer outline-none focus-visible:[&>circle]:stroke-lime"
            onClick={() => onSelect(point.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect(point.id);
              }
            }}
          >
            {content}
          </g>
        ) : (
          <g key={point.id}>{content}</g>
        );
      })}
    </svg>
  );
}

/** Legend for the pins, with translated labels. */
export function MapLegend({ area, office }: { area: string; office: string }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
      <li className="flex items-center gap-2">
        <span className="size-3 rounded-full bg-ocean" />
        {area}
      </li>
      <li className="flex items-center gap-2">
        <span className="size-3 rounded-[3px] bg-lime" />
        {office}
      </li>
    </ul>
  );
}
