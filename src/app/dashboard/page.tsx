import { AppShell } from "@/components/layout/app-shell";
import { TodayHero } from "@/components/dashboard/today-hero";
import { NextJobCard } from "@/components/dashboard/next-job-card";
import { WeekPanel } from "@/components/dashboard/week-panel";
import { JobCard } from "@/components/jobs/job-card";
import { jobs, getNextJob } from "@/lib/mock-data";

export default function DashboardPage() {
  const nextJob = getNextJob();
  const queue = jobs.filter((j) => j.id !== nextJob?.id);

  return (
    <AppShell>
      <div className="flex flex-col gap-5">
        <TodayHero />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2">{nextJob && <NextJobCard job={nextJob} />}</div>
          <WeekPanel />
        </div>

        <div className="rounded-[var(--radius-card)] bg-linen/40 border border-linen-deep/50 p-4 md:p-5">
          <div className="flex items-center justify-between px-1 mb-3">
            <h2 className="font-display text-[19px]">Today&apos;s queue</h2>
            <span className="text-[13px] text-slate font-mono">{jobs.length} jobs</span>
          </div>
          <div className="flex flex-col gap-2">
            {queue.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
