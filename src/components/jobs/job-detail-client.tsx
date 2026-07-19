"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  MapPin,
  Clock3,
  AlertTriangle,
  ChevronRight,
  FileText,
} from "lucide-react";
import {
  Job,
  JobStatus,
  JOB_STATUS_SEQUENCE,
  JOB_STATUS_LABEL,
  SERVICE_TYPE_LABEL,
} from "@/lib/types";
import { SERVICE_ICON, STATUS_BADGE_VARIANT } from "@/lib/status-meta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusStepper } from "@/components/jobs/status-stepper";
import { CompletionForm, CompletionSuccess } from "@/components/jobs/completion-form";
import { ServiceCertificate } from "@/components/jobs/service-certificate";

const NEXT_STAGE_LABEL: Partial<Record<JobStatus, string>> = {
  assigned: "Start travelling",
  travelling: "Mark as reached",
  reached: "Start job",
};

export function JobDetailClient({ job: initialJob }: { job: Job }) {
  const [job, setJob] = useState(initialJob);
  const [showCertificate, setShowCertificate] = useState(false);
  const Icon = SERVICE_ICON[job.serviceType];
  const currentIndex = JOB_STATUS_SEQUENCE.indexOf(job.status);
  const nextStatus = JOB_STATUS_SEQUENCE[currentIndex + 1];

  function advance() {
    if (!nextStatus || nextStatus === "completed") return;
    setJob((prev) => ({
      ...prev,
      status: nextStatus,
      timeline: [
        ...prev.timeline,
        { id: `t${prev.timeline.length + 1}`, status: nextStatus, timestamp: new Date().toISOString() },
      ],
    }));
  }

  function handleCompletion(notes: string, photoUrls: string[], signatureDataUrl: string | null) {
    const now = new Date().toISOString();
    setJob((prev) => ({
      ...prev,
      status: "completed",
      timeline: [
        ...prev.timeline,
        { id: `t${prev.timeline.length + 1}`, status: "completed", timestamp: now },
      ],
      completion: {
        technicianNotes: notes,
        photoUrls,
        signatureDataUrl,
        completedAt: now,
        customerNotified: true,
      },
    }));
  }

  return (
    <div className="flex flex-col gap-5 pb-8">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate hover:text-charcoal w-fit"
      >
        <ArrowLeft size={15} />
        All jobs
      </Link>

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linen text-charcoal-soft">
            <Icon size={20} />
          </div>
          <div>
            <h1 className="font-display text-[24px] leading-tight">{job.customer.name}</h1>
            <p className="text-[13.5px] text-slate font-mono mt-0.5">{job.code}</p>
          </div>
        </div>
        <Badge variant={STATUS_BADGE_VARIANT[job.status]}>{JOB_STATUS_LABEL[job.status]}</Badge>
      </div>

      {job.priority === "urgent" && job.status !== "completed" && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 rounded-2xl bg-signal-red-soft border border-signal-red/20 px-4 py-3.5"
        >
          <AlertTriangle size={18} className="text-signal-red shrink-0 mt-0.5" />
          <div>
            <p className="text-[13.5px] font-semibold text-signal-red">Time-sensitive job</p>
            <p className="text-[13px] text-signal-red/85 mt-0.5">{job.requestNotes}</p>
          </div>
        </motion.div>
      )}

      {/* Status progress */}
      <div className="rounded-[var(--radius-card)] bg-mist border border-linen-deep/60 shadow-[var(--shadow-card)] p-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[13px] font-medium text-slate">Job progress</p>
          <p className="text-[13px] text-slate font-mono">{job.scheduledWindow}</p>
        </div>
        <StatusStepper current={job.status} />
        <div className="flex justify-between mt-2">
          {JOB_STATUS_SEQUENCE.map((s) => (
            <span key={s} className="text-[10.5px] text-slate-soft w-0 flex-1 text-center first:text-left last:text-right truncate">
              {JOB_STATUS_LABEL[s]}
            </span>
          ))}
        </div>

        <div className="mt-5">
          {job.status === "completed" && job.completion ? (
            <div className="flex flex-col gap-3">
              <CompletionSuccess notifiedAt={job.completion.completedAt} />
              <Button variant="outline" size="md" onClick={() => setShowCertificate(true)}>
                <FileText size={15} />
                View service certificate
              </Button>
            </div>
          ) : job.status === "working" ? (
            <CompletionForm onComplete={handleCompletion} />
          ) : (
            <Button variant="primary" size="lg" className="w-full" onClick={advance}>
              {NEXT_STAGE_LABEL[job.status]}
              <ChevronRight size={17} />
            </Button>
          )}
        </div>
      </div>

      {/* Customer & job info */}
      <div className="rounded-[var(--radius-card)] bg-mist border border-linen-deep/60 shadow-[var(--shadow-card)] p-5 flex flex-col gap-4">
        <p className="text-[13px] font-medium text-slate">Customer & job details</p>

        <div className="flex items-start gap-3">
          <MapPin size={16} className="text-slate mt-0.5 shrink-0" />
          <div>
            <p className="text-[14px] text-charcoal-soft">{job.customer.address}</p>
            <p className="text-[13px] text-slate">{job.customer.locality} · {job.distanceKm} km away</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock3 size={16} className="text-slate mt-0.5 shrink-0" />
          <div>
            <p className="text-[14px] text-charcoal-soft">{job.productName}</p>
            <p className="text-[13px] text-slate">
              {SERVICE_TYPE_LABEL[job.serviceType]} · ₹{job.priceInr.toLocaleString("en-IN")} ·
              ~{job.estimatedDurationMins} min
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-linen/50 px-3.5 py-3">
          <p className="text-[12.5px] font-medium text-slate mb-1">Request notes</p>
          <p className="text-[13.5px] text-charcoal-soft leading-relaxed">{job.requestNotes}</p>
        </div>

        <a
          href={`tel:${job.customer.phone.replace(/\s/g, "")}`}
          className="flex items-center justify-center gap-2 rounded-full border border-linen-deep bg-paper h-11 text-[14px] font-medium text-charcoal hover:bg-linen transition-colors"
        >
          <Phone size={16} />
          Call {job.customer.name.split(" ")[0]} · {job.customer.phone}
        </a>
      </div>

      {/* Timeline */}
      <div className="rounded-[var(--radius-card)] bg-mist border border-linen-deep/60 shadow-[var(--shadow-card)] p-5">
        <p className="text-[13px] font-medium text-slate mb-4">Activity timeline</p>
        <div className="flex flex-col gap-4">
          {job.timeline.map((event, i) => (
            <div key={event.id} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <span className="h-2 w-2 rounded-full bg-charcoal shrink-0 mt-1" />
                {i < job.timeline.length - 1 && <span className="w-px flex-1 bg-linen-deep mt-1" />}
              </div>
              <div className="pb-1">
                <p className="text-[13.5px] font-medium text-charcoal-soft">
                  {JOB_STATUS_LABEL[event.status]}
                </p>
                <p className="text-[12.5px] text-slate font-mono">
                  {new Date(event.timestamp).toLocaleTimeString("en-IN", {
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showCertificate && (
        <ServiceCertificate job={job} onClose={() => setShowCertificate(false)} />
      )}
    </div>
  );
}
