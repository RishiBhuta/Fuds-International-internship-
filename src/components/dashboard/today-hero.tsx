import { technician, jobs } from "@/lib/mock-data";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// A quiet nod to what Fuds actually installs — a sensor coverage grid,
// not a generic gradient blob.
function CoverageTexture() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-[0.09] pointer-events-none"
      preserveAspectRatio="xMaxYMid slice"
      viewBox="0 0 500 300"
      fill="none"
    >
      <defs>
        <pattern id="grid" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M34 0H0V34" stroke="var(--paper)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="500" height="300" fill="url(#grid)" />
      <circle cx="410" cy="90" r="70" stroke="var(--amber)" strokeWidth="1" />
      <circle cx="410" cy="90" r="45" stroke="var(--amber)" strokeWidth="1" />
      <circle cx="410" cy="90" r="3" fill="var(--amber)" />
      <path d="M410 90 340 40M410 90 470 30M410 90 350 150" stroke="var(--amber)" strokeWidth="0.7" opacity="0.6" />
    </svg>
  );
}

export function TodayHero() {
  const remaining = jobs.filter((j) => j.status !== "completed").length;
  const totalDistance = jobs
    .filter((j) => j.status !== "completed")
    .reduce((sum, j) => sum + j.distanceKm, 0);
  const totalValue = jobs
    .filter((j) => j.status !== "completed")
    .reduce((sum, j) => sum + j.priceInr, 0);
  const firstName = technician.name.split(" ")[0];

  return (
    <div className="rounded-[var(--radius-card)] bg-charcoal text-paper px-6 py-8 md:px-9 md:py-10 relative overflow-hidden">
      <CoverageTexture />

      <p className="text-[12px] font-medium text-paper/45 tracking-[0.08em] uppercase relative">
        {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
      </p>
      <h1 className="font-display text-[32px] md:text-[42px] leading-[1.08] mt-2 relative max-w-md">
        {getGreeting()}, {firstName}.
      </h1>
      <p className="text-[15px] text-paper/55 mt-2.5 max-w-sm relative">
        {remaining} jobs left today, roughly {totalDistance.toFixed(1)} km of driving between them.
      </p>

      <div className="flex items-stretch gap-6 md:gap-9 mt-8 relative">
        <Stat label="Done" value={`${technician.todayJobsCompleted}/${technician.todayJobsTotal}`} />
        <Divider />
        <Stat label="Remaining" value={String(remaining)} />
        <Divider />
        <Stat label="Distance" value={`${totalDistance.toFixed(1)}km`} />
        <Divider />
        <Stat label="Value left" value={`₹${totalValue.toLocaleString("en-IN")}`} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10.5px] text-paper/40 font-medium tracking-[0.1em] uppercase">{label}</p>
      <p className="text-[19px] font-mono mt-1">{value}</p>
    </div>
  );
}

function Divider() {
  return <div className="w-px bg-paper/10 my-0.5" />;
}
