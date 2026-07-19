import { JOB_STATUS_SEQUENCE, JobStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StatusStepper({
  current,
  size = "md",
}: {
  current: JobStatus;
  size?: "sm" | "md";
}) {
  const currentIndex = JOB_STATUS_SEQUENCE.indexOf(current);

  return (
    <div className="flex items-center w-full">
      {JOB_STATUS_SEQUENCE.map((status, i) => {
        const isDone = i < currentIndex || current === "completed";
        const isCurrent = i === currentIndex && current !== "completed";
        const isLast = i === JOB_STATUS_SEQUENCE.length - 1;

        return (
          <div key={status} className="flex items-center flex-1 last:flex-initial">
            <div
              className={cn(
                "rounded-full shrink-0 transition-colors duration-300",
                size === "sm" ? "h-2 w-2" : "h-2.5 w-2.5",
                isDone && "bg-charcoal",
                isCurrent && "bg-amber ring-4 ring-amber-soft",
                !isDone && !isCurrent && "bg-linen-deep"
              )}
            />
            {!isLast && (
              <div
                className={cn(
                  "flex-1 mx-1 rounded-full transition-colors duration-300",
                  size === "sm" ? "h-[2px]" : "h-[3px]",
                  isDone ? "bg-charcoal" : "bg-linen-deep"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
