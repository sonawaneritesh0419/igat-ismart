import { Skeleton } from "@/shared/components/ui/skeleton";
import { cn } from "@/shared/lib/utils";

type SkeletonLoaderProps = {
  // form: Label + input grid; table: Rows; card: A few lines.
  variant?: "form" | "table" | "card";
  rows?: number;
  columns?: number;
  className?: string;
};

// Shows the shape of the form or table while data is loading for the first time.
export function SkeletonLoader({ variant = "form", rows, columns = 4, className }: SkeletonLoaderProps) {
  if (variant === "table") {
    const count = rows ?? 5;
    return (
      <div role="status" aria-label="Loading" className={cn("flex flex-col gap-2", className)}>
        <Skeleton className="h-9 w-full" />
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
            {Array.from({ length: columns }, (__, cell) => (
              <Skeleton key={cell} className="h-7" />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div role="status" aria-label="Loading" className={cn("flex flex-col gap-2", className)}>
        {Array.from({ length: rows ?? 3 }, (_, index) => (
          <Skeleton key={index} className={cn("h-4", index === 0 ? "w-1/3" : "w-full")} />
        ))}
      </div>
    );
  }

  return (
    <div role="status" aria-label="Loading" className={cn("form-grid", className)}>
      {Array.from({ length: rows ?? 6 }, (_, index) => (
        <div key={index} className="flex flex-col gap-2">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-9 w-full" />
        </div>
      ))}
    </div>
  );
}
