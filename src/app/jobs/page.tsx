import { AppShell } from "@/components/layout/app-shell";
import { JobListClient } from "@/components/jobs/job-list-client";
import { jobs } from "@/lib/mock-data";

export default function JobsPage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-1 mb-5">
        <h1 className="font-display text-[26px]">All jobs</h1>
        <p className="text-[14px] text-slate">
          Every job assigned to you today, in one place.
        </p>
      </div>
      <JobListClient jobs={jobs} />
    </AppShell>
  );
}
