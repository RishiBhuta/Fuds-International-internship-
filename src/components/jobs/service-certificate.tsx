"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, Printer, ShieldCheck } from "lucide-react";
import { Job, SERVICE_TYPE_LABEL } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { technician } from "@/lib/mock-data";

export function ServiceCertificate({ job, onClose }: { job: Job; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!job.completion) return null;
  const completedAt = new Date(job.completion.completedAt);

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-charcoal/50 backdrop-blur-sm p-0 md:p-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="w-full md:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-[24px] md:rounded-[24px] bg-paper shadow-[var(--shadow-raised)]"
      >
        {/* toolbar - hidden on print */}
        <div className="print:hidden flex items-center justify-between px-5 py-3.5 border-b border-linen-deep sticky top-0 bg-paper z-10">
          <p className="text-[13.5px] font-semibold text-charcoal-soft">Service certificate</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer size={14} />
              Download / Print
            </Button>
            <button
              onClick={onClose}
              className="h-8 w-8 rounded-full flex items-center justify-center text-slate hover:bg-linen"
              aria-label="Close certificate"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* certificate content */}
        <div id="certificate-print-area" className="px-6 py-7 md:px-8 md:py-9">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-[22px] leading-none">Fuds International</p>
              <p className="text-[12px] text-slate mt-1">Service Completion Certificate</p>
            </div>
            {job.certificateEligible && (
              <div className="flex items-center gap-1.5 rounded-full bg-amber-soft text-amber-deep px-3 py-1.5 text-[11.5px] font-semibold">
                <ShieldCheck size={14} />
                Form 65B
              </div>
            )}
          </div>

          <div className="h-px bg-linen-deep my-5" />

          <dl className="grid grid-cols-2 gap-y-4 gap-x-4 text-[13.5px]">
            <Field label="Job code" value={job.code} mono />
            <Field label="Service" value={SERVICE_TYPE_LABEL[job.serviceType]} />
            <Field label="Product" value={job.productName} span2 />
            <Field label="Customer" value={job.customer.name} />
            <Field label="Location" value={job.customer.locality} />
            <Field label="Address" value={job.customer.address} span2 />
            <Field
              label="Completed on"
              value={completedAt.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            />
            <Field
              label="Time"
              value={completedAt.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}
            />
            <Field label="Technician" value={technician.name} />
            <Field label="Employee ID" value={technician.employeeId} mono />
          </dl>

          {job.completion.technicianNotes && (
            <div className="mt-5 rounded-xl bg-linen/50 px-4 py-3">
              <p className="text-[11.5px] font-medium text-slate mb-1">Work summary</p>
              <p className="text-[13.5px] text-charcoal-soft leading-relaxed">
                {job.completion.technicianNotes}
              </p>
            </div>
          )}

          {job.certificateEligible && (
            <p className="text-[12px] text-slate leading-relaxed mt-5">
              This certificate confirms the above service was performed and verified by a Fuds
              International technician. Where applicable, footage handling for this job followed
              the customer&apos;s Form 65B certification request as listed in the original service
              order.
            </p>
          )}

          <div className="mt-6 pt-5 border-t border-linen-deep flex items-end justify-between">
            <div>
              <p className="text-[11.5px] text-slate mb-1">Customer signature</p>
              {job.completion.signatureDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={job.completion.signatureDataUrl}
                  alt="Customer signature"
                  className="h-14 w-40 object-contain -ml-1"
                />
              ) : (
                <div className="h-14 w-40 border-b border-linen-deep" />
              )}
            </div>
            <p className="text-[11px] text-slate-soft font-mono">Certificate ID: {job.code}-C</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Field({
  label,
  value,
  mono,
  span2,
}: {
  label: string;
  value: string;
  mono?: boolean;
  span2?: boolean;
}) {
  return (
    <div className={span2 ? "col-span-2" : undefined}>
      <p className="text-[11px] text-slate mb-0.5">{label}</p>
      <p className={mono ? "font-mono text-charcoal-soft" : "text-charcoal-soft"}>{value}</p>
    </div>
  );
}
