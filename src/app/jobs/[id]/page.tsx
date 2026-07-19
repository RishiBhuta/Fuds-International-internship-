import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { JobDetailClient } from "@/components/jobs/job-detail-client";
import { getJobById } from "@/lib/mock-data";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = getJobById(id);

  if (!job) notFound();

  return (
    <AppShell>
      <JobDetailClient job={job} />
    </AppShell>
  );
}
