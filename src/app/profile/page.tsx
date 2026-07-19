import { Star, Phone, Calendar, BadgeCheck } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { WeekPanel } from "@/components/dashboard/week-panel";
import { technician, jobs } from "@/lib/mock-data";

export default function ProfilePage() {
  const completedJobs = jobs.filter((j) => j.status === "completed");
  const lifetimeValue = jobs.reduce((sum, j) => sum + j.priceInr, 0);

  return (
    <AppShell>
      <div className="flex flex-col gap-5">
        <div className="rounded-[var(--radius-card)] bg-charcoal text-paper px-6 py-8 md:px-9 md:py-9 flex items-center gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-soft text-amber-deep font-display text-[24px]">
            {technician.avatarInitials}
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-[26px] leading-tight truncate">{technician.name}</h1>
            <p className="text-[14px] text-paper/55 mt-0.5">{technician.role}</p>
            <div className="flex items-center gap-1.5 mt-2">
              <Star size={14} className="text-amber fill-amber" />
              <span className="text-[13.5px] font-mono">{technician.rating}</span>
              <span className="text-[12.5px] text-paper/40">· {completedJobs.length} jobs closed today</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 rounded-[var(--radius-card)] bg-mist border border-linen-deep/60 shadow-[var(--shadow-card)] p-5 flex flex-col gap-4">
            <p className="text-[13px] font-medium text-slate">Employee details</p>

            <InfoRow icon={BadgeCheck} label="Employee ID" value={technician.employeeId} mono />
            <InfoRow icon={Phone} label="Phone" value={technician.phone} />
            <InfoRow
              icon={Calendar}
              label="Joined"
              value={new Date(technician.joinedOn).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            />

            <div className="pt-3 border-t border-linen-deep/60">
              <p className="text-[12.5px] font-medium text-slate mb-2.5">Certified for</p>
              <div className="flex flex-wrap gap-2">
                {technician.certifications.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-linen px-3 py-1.5 text-[12.5px] font-medium text-charcoal-soft"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <WeekPanel />
        </div>

        <div className="rounded-[var(--radius-card)] bg-mist border border-linen-deep/60 shadow-[var(--shadow-card)] p-5">
          <p className="text-[13px] font-medium text-slate mb-1">Lifetime job value handled</p>
          <p className="font-display text-[28px]">₹{lifetimeValue.toLocaleString("en-IN")}</p>
          <p className="text-[13px] text-slate mt-1">Across {jobs.length} jobs on record.</p>
        </div>
      </div>
    </AppShell>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon size={16} className="text-slate shrink-0" />
      <div>
        <p className="text-[11.5px] text-slate">{label}</p>
        <p className={mono ? "text-[14px] font-mono text-charcoal-soft" : "text-[14px] text-charcoal-soft"}>
          {value}
        </p>
      </div>
    </div>
  );
}
