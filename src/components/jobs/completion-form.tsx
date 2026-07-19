"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignaturePad } from "@/components/jobs/signature-pad";

export function CompletionForm({
  onComplete,
}: {
  onComplete: (notes: string, photoUrls: string[], signatureDataUrl: string | null) => void;
}) {
  const [notes, setNotes] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [signature, setSignature] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    const urls = Array.from(files).map((f) => URL.createObjectURL(f));
    setPhotos((prev) => [...prev, ...urls].slice(0, 4));
    e.target.value = "";
  }

  function removePhoto(url: string) {
    setPhotos((prev) => prev.filter((p) => p !== url));
  }

  function handleSubmit() {
    setSubmitting(true);
    // Simulate a network round-trip for the completion notification
    setTimeout(() => {
      onComplete(notes, photos, signature);
    }, 900);
  }

  return (
    <div className="rounded-2xl border border-linen-deep/60 bg-linen/40 p-4 md:p-5">
      <p className="text-[14px] font-semibold text-charcoal-soft mb-3">
        Complete this job
      </p>

      <label className="text-[12.5px] font-medium text-slate">Photos (optional, up to 4)</label>
      <div className="flex flex-wrap gap-2 mt-2 mb-4">
        {photos.map((url) => (
          <div key={url} className="relative h-16 w-16 rounded-xl overflow-hidden border border-linen-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="Job completion" className="h-full w-full object-cover" />
            <button
              onClick={() => removePhoto(url)}
              className="absolute top-0.5 right-0.5 h-[18px] w-[18px] rounded-full bg-charcoal/70 text-paper flex items-center justify-center"
              aria-label="Remove photo"
            >
              <X size={11} />
            </button>
          </div>
        ))}
        {photos.length < 4 && (
          <label className="h-16 w-16 rounded-xl border border-dashed border-linen-deep flex items-center justify-center text-slate-soft cursor-pointer hover:border-amber hover:text-amber transition-colors">
            <Camera size={18} />
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
          </label>
        )}
      </div>

      <label className="text-[12.5px] font-medium text-slate">Customer sign-off</label>
      <div className="mt-2 mb-4">
        <SignaturePad onChange={setSignature} />
      </div>

      <label className="text-[12.5px] font-medium text-slate" htmlFor="completion-notes">
        Technician notes
      </label>
      <textarea
        id="completion-notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="What was done, any follow-up needed, parts used..."
        rows={3}
        className="w-full mt-2 rounded-xl bg-mist border border-linen-deep/70 px-3.5 py-2.5 text-[14px] placeholder:text-slate-soft resize-none focus:outline-none focus-visible:outline-2 focus-visible:outline-amber"
      />

      <Button
        variant="accent"
        size="lg"
        className="w-full mt-4"
        onClick={handleSubmit}
        disabled={submitting}
      >
        {submitting ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            Notifying customer...
          </>
        ) : (
          <>
            <CheckCircle2 size={17} />
            Mark complete & notify customer
          </>
        )}
      </Button>
    </div>
  );
}

export function CompletionSuccess({ notifiedAt }: { notifiedAt: string }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-signal-green/25 bg-signal-green-soft px-4 py-4 flex items-start gap-3"
      >
        <CheckCircle2 size={20} className="text-signal-green shrink-0 mt-0.5" />
        <div>
          <p className="text-[14px] font-semibold text-signal-green">Job completed</p>
          <p className="text-[13px] text-signal-green/80 mt-0.5">
            Customer notified at{" "}
            {new Date(notifiedAt).toLocaleTimeString("en-IN", {
              hour: "numeric",
              minute: "2-digit",
            })}
            .
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
