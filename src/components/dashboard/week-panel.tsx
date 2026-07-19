import { weeklyCompletions, weeklyLabels } from "@/lib/mock-data";

export function WeekPanel() {
  const max = Math.max(...weeklyCompletions, 1);
  const total = weeklyCompletions.reduce((a, b) => a + b, 0);

  return (
    <div className="rounded-[var(--radius-card)] bg-mist border border-linen-deep/60 shadow-[var(--shadow-card)] p-5 h-full flex flex-col">
      <p className="text-[12px] font-medium text-slate tracking-wide uppercase">This week</p>
      <p className="font-display text-[26px] mt-1">{total} jobs closed</p>

      <div className="flex items-end gap-2.5 mt-auto pt-6 h-24">
        {weeklyCompletions.map((v, i) => {
          const isToday = i === new Date().getDay() - 1;
          const heightPct = Math.max((v / max) * 100, 6);
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div
                className="w-full rounded-t-[5px] transition-all"
                style={{
                  height: `${heightPct}%`,
                  background: isToday ? "var(--amber)" : "var(--linen-deep)",
                }}
              />
              <span
                className="text-[10.5px] font-mono"
                style={{ color: isToday ? "var(--amber-deep)" : "var(--slate-soft)" }}
              >
                {weeklyLabels[i]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
