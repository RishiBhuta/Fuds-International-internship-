"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Job } from "@/lib/types";
import { JobCard } from "./job-card";
import { JobFilterTabs, JobFilter } from "./job-filter-tabs";

function matchesFilter(job: Job, filter: JobFilter) {
  if (filter === "all") return true;
  if (filter === "pending") return job.status === "assigned";
  if (filter === "in_progress")
    return ["travelling", "reached", "working"].includes(job.status);
  return job.status === "completed";
}

export function JobListClient({ jobs }: { jobs: Job[] }) {
  const [filter, setFilter] = useState<JobFilter>("all");
  const [query, setQuery] = useState("");

  const counts: Record<JobFilter, number> = {
    all: jobs.length,
    pending: jobs.filter((j) => j.status === "assigned").length,
    in_progress: jobs.filter((j) =>
      ["travelling", "reached", "working"].includes(j.status)
    ).length,
    completed: jobs.filter((j) => j.status === "completed").length,
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (!matchesFilter(job, filter)) return false;
      if (!q) return true;
      return (
        job.customer.name.toLowerCase().includes(q) ||
        job.code.toLowerCase().includes(q) ||
        job.customer.locality.toLowerCase().includes(q)
      );
    });
  }, [jobs, filter, query]);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-soft"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by customer, job code, or area"
          className="w-full h-11 rounded-full bg-mist border border-linen-deep/70 pl-10 pr-4 text-[14px] placeholder:text-slate-soft focus:outline-none focus-visible:outline-2 focus-visible:outline-amber"
        />
      </div>

      <JobFilterTabs active={filter} onChange={setFilter} counts={counts} />

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-linen-deep bg-linen/30 px-6 py-14 text-center">
          <p className="text-[15px] font-medium text-charcoal-soft">No jobs match</p>
          <p className="text-[13.5px] text-slate mt-1">
            Try a different search term or switch filters.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.03 }}
            >
              <JobCard job={job} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
