import { MAP_HEIGHT, MAP_WIDTH, type MapPoint } from "@/lib/geo/types";
import { cn } from "@/lib/utils";

const pinColour: Record<MapPoint["kind"], string> = {
  port: "#0081C5",
  service: "#9DAC20",
  office: "#003767",
};

interface MapPinsProps {
  points: MapPoint[];
  activeId?: string;
  showLabels?: boolean;
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * Pin overlay in map coordinates. Has no state of its own, so it renders on the server
 * (homepage) and inside the interactive directory alike.
 */
export function MapPins({ points, activeId, showLabels = true, onSelect, className }: MapPinsProps) {
  return (
    <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} className={cn("absolute inset-0 size-full", className)} role="img" aria-label="Map of Green Award network locations">
      {points.map((point) => {
        const active = point.id === activeId;
        const colour = pinColour[point.kind];
        const labelWidth = point.label.length * 6.4 + 18;
        const content = (
          <>
            <title>{point.label}</title>
            {point.kind === "office" ? (
              <rect x={point.x - 6} y={point.y - 6} width={12} height={12} rx={3} fill={colour} stroke="#fff" strokeWidth={2} />
            ) : (
              <>
                <circle cx={point.x} cy={point.y} r={active ? 15 : 11} fill={colour} opacity={0.18} />
                <circle cx={point.x} cy={point.y} r={active ? 7 : 5.5} fill={colour} stroke="#fff" strokeWidth={2} />
              </>
            )}
            {(showLabels || active) && point.kind !== "office" && (
              <g>
                <rect x={point.x + 9} y={point.y - 21} rx={9} width={labelWidth} height={18} fill="#fff" stroke="#DCE6EF" />
                <text x={point.x + 18} y={point.y - 8.5} fontSize={11} fontWeight={600} fill="#003767">
                  {point.label}
                </text>
              </g>
            )}
          </>
        );
        return onSelect ? (
          <g
            key={point.id}
            role="button"
            tabIndex={0}
            aria-label={point.label}
            aria-pressed={active}
            className="cursor-pointer outline-none focus-visible:[&>circle]:stroke-ocean"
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

export function MapLegend({ className }: { className?: string }) {
  const items: { kind: MapPoint["kind"]; label: string }[] = [
    { kind: "port", label: "Port" },
    { kind: "service", label: "Service provider" },
    { kind: "office", label: "Green Award office" },
  ];
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground", className)}>
      {items.map((item) => (
        <li key={item.kind} className="flex items-center gap-2">
          <span className={cn("size-2.5", item.kind === "office" ? "rounded-[3px]" : "rounded-full")} style={{ background: pinColour[item.kind] }} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
