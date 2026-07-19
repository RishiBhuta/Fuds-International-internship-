"use client";

import { useState } from "react";
import { LogOut, Bell, Ruler, Moon } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { technician } from "@/lib/mock-data";

export default function SettingsPage() {
  const [jobAlerts, setJobAlerts] = useState(true);
  const [urgentAlerts, setUrgentAlerts] = useState(true);
  const [customerMessages, setCustomerMessages] = useState(false);
  const [useKm, setUseKm] = useState(true);

  return (
    <AppShell>
      <div className="flex flex-col gap-5 max-w-xl">
        <div>
          <h1 className="font-display text-[26px]">Settings</h1>
          <p className="text-[14px] text-slate mt-0.5">
            Preferences for {technician.name.split(" ")[0]} · {technician.employeeId}
          </p>
        </div>

        <Section title="Notifications" icon={Bell}>
          <SettingRow
            label="New job alerts"
            description="Get notified the moment a job is assigned to you"
            checked={jobAlerts}
            onChange={setJobAlerts}
          />
          <SettingRow
            label="Urgent job alerts"
            description="High-priority push even if other alerts are off"
            checked={urgentAlerts}
            onChange={setUrgentAlerts}
          />
          <SettingRow
            label="Customer messages"
            description="Notify me when a customer replies after a job"
            checked={customerMessages}
            onChange={setCustomerMessages}
          />
        </Section>

        <Section title="Preferences" icon={Ruler}>
          <SettingRow
            label="Use kilometres"
            description="Switches to miles when off"
            checked={useKm}
            onChange={setUseKm}
          />
          <SettingRow
            label="Dark mode"
            description="Coming soon"
            checked={false}
            onChange={() => {}}
            disabled
            icon={Moon}
          />
        </Section>

        <div className="rounded-[var(--radius-card)] bg-mist border border-linen-deep/60 shadow-[var(--shadow-card)] p-5">
          <p className="text-[13px] font-medium text-slate mb-3">Account</p>
          <Button variant="outline" size="md">
            <LogOut size={15} />
            Log out
          </Button>
        </div>

        <p className="text-[12px] text-slate-soft text-center mt-2">
          Fuds Technician Dashboard · Prototype build
        </p>
      </div>
    </AppShell>
  );
}

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Bell;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[var(--radius-card)] bg-mist border border-linen-deep/60 shadow-[var(--shadow-card)] p-5">
      <div className="flex items-center gap-2 mb-1">
        <Icon size={15} className="text-slate" />
        <p className="text-[13px] font-medium text-slate">{title}</p>
      </div>
      <div className="flex flex-col divide-y divide-linen-deep/50 mt-2">{children}</div>
    </div>
  );
}

function SettingRow({
  label,
  description,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
  icon?: typeof Bell;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 first:pt-2 last:pb-1">
      <div>
        <p className="text-[14px] font-medium text-charcoal-soft">{label}</p>
        <p className="text-[12.5px] text-slate mt-0.5">{description}</p>
      </div>
      <Switch checked={checked} onChange={onChange} disabled={disabled} />
    </div>
  );
}
