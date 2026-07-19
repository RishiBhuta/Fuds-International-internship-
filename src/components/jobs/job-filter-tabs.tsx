"use client";

import { cn } from "@/lib/utils";

export type JobFilter = "all" | "pending" | "in_progress" | "completed";

const TABS: { key: JobFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "in_progress", label: "In Progress" },
  { key: "completed", label: "Completed" },
];

export function JobFilterTabs({
  active,
  onChange,
  counts,
}: {
  active: JobFilter;
  onChange: (f: JobFilter) => void;
  counts: Record<JobFilter, number>;
}) {
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={cn(
            "shrink-0 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors",
            active === tab.key
              ? "bg-charcoal text-paper"
              : "bg-linen text-slate hover:text-charcoal"
          )}
        >
          {tab.label}
          <span
            className={cn(
              "ml-1.5 font-mono text-[11.5px]",
              active === tab.key ? "text-paper/50" : "text-slate-soft"
            )}
          >
            {counts[tab.key]}
          </span>
        </button>
      ))}
    </div>
  );
}
