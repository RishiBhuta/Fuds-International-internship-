import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Job, JOB_STATUS_LABEL } from "@/lib/types";
import { SERVICE_ICON } from "@/lib/status-meta";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const EDGE_COLOR: Record<Job["status"], string> = {
  assigned: "var(--linen-deep)",
  travelling: "var(--signal-blue)",
  reached: "var(--signal-blue)",
  working: "var(--amber)",
  completed: "var(--signal-green)",
};

export function JobCard({ job }: { job: Job }) {
  const Icon = SERVICE_ICON[job.serviceType];
  const isCompleted = job.status === "completed";

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="relative flex items-center gap-3.5 rounded-xl bg-mist pl-4 pr-3.5 py-3 overflow-hidden transition-colors hover:bg-linen/50 group"
    >
      <span
        className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: EDGE_COLOR[job.status] }}
      />

      <Icon size={16} className={cn("shrink-0", isCompleted ? "text-slate-soft" : "text-charcoal-soft")} />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p
            className={cn(
              "text-[14.5px] font-medium truncate",
              isCompleted && "text-slate line-through decoration-linen-deep"
            )}
          >
            {job.customer.name}
          </p>
          {job.priority === "urgent" && !isCompleted && (
            <Badge variant="red" className="shrink-0">
              Urgent
            </Badge>
          )}
        </div>
        <p className="text-[12.5px] text-slate truncate mt-0.5">
          {job.productName} <span className="text-slate-soft">·</span> ₹{job.priceInr.toLocaleString("en-IN")}
        </p>
      </div>

      <span className="text-[12px] text-slate font-mono shrink-0 hidden sm:block">
        {JOB_STATUS_LABEL[job.status]}
      </span>

      <ChevronRight
        size={16}
        className="text-slate-soft shrink-0 transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}
