"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Clock3 } from "lucide-react";
import { Job, JOB_STATUS_LABEL } from "@/lib/types";
import { SERVICE_ICON } from "@/lib/status-meta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusStepper } from "@/components/jobs/status-stepper";

export function NextJobCard({ job }: { job: Job }) {
  const Icon = SERVICE_ICON[job.serviceType];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="rounded-[var(--radius-card)] bg-mist border border-amber/30 shadow-[var(--shadow-raised)] p-5 md:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber animate-pulse" />
          <p className="text-[12px] font-semibold uppercase tracking-wide text-amber-deep">
            Next up
          </p>
        </div>
        {job.priority === "urgent" && <Badge variant="red">Urgent</Badge>}
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-1.5 text-slate-soft mb-1.5">
          <Icon size={14} />
          <span className="text-[12px] font-mono">{job.code}</span>
        </div>
        <p className="font-display text-[24px] leading-snug">{job.customer.name}</p>
        <p className="text-[14px] text-slate mt-0.5">
          {job.productName} · ₹{job.priceInr.toLocaleString("en-IN")}
        </p>
      </div>

      <div className="flex flex-col gap-2 mt-4 text-[14px] text-charcoal-soft">
        <div className="flex items-center gap-2">
          <MapPin size={15} className="text-slate shrink-0" />
          <span className="truncate">{job.customer.address}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock3 size={15} className="text-slate shrink-0" />
          <span>
            {job.scheduledWindow} · {job.distanceKm} km away
          </span>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[12px] font-medium text-slate">
            {JOB_STATUS_LABEL[job.status]}
          </p>
        </div>
        <StatusStepper current={job.status} />
      </div>

      <Link href={`/jobs/${job.id}`} className="block mt-5">
        <Button variant="accent" size="lg" className="w-full">
          Open job
          <ArrowUpRight size={17} />
        </Button>
      </Link>
    </motion.div>
  );
}
