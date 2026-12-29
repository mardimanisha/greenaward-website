import { LoaderCircle } from "lucide-react";

/** Shown in place of the table while the list of ships is loading. */
export function CertifiedSkeleton({ label }: { label: string }) {
  return (
    <div>
      <p role="status" className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
        <LoaderCircle className="size-4 animate-spin text-ocean" aria-hidden="true" />
        {label}
      </p>
      <div className="mt-3 overflow-hidden rounded-2xl border border-border" aria-hidden="true">
        <div className="h-11 bg-foam" />
        <div className="animate-pulse divide-y divide-border motion-reduce:animate-none">
          {Array.from({ length: 10 }, (_, row) => (
            <div key={row} className="flex h-[52px] items-center gap-8 px-5">
              <span className="h-3.5 w-1/3 rounded bg-sky md:w-1/5" />
              <span className="h-3.5 w-1/4 rounded bg-foam md:w-1/6" />
              <span className="h-3.5 flex-1 rounded bg-foam max-md:hidden" />
              <span className="h-3.5 w-24 rounded bg-foam max-md:hidden" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
