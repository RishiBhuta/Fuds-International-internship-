export type JobStatus =
  | "assigned"
  | "travelling"
  | "reached"
  | "working"
  | "completed";

export const JOB_STATUS_SEQUENCE: JobStatus[] = [
  "assigned",
  "travelling",
  "reached",
  "working",
  "completed",
];

export const JOB_STATUS_LABEL: Record<JobStatus, string> = {
  assigned: "Assigned",
  travelling: "Travelling",
  reached: "Reached",
  working: "Working",
  completed: "Completed",
};

export type ServiceType =
  | "cctv_installation"
  | "av_solution"
  | "access_control"
  | "wifi_networking"
  | "cabling"
  | "intercom_epabx"
  | "video_door_phone"
  | "cctv_backup_certified";

export const SERVICE_TYPE_LABEL: Record<ServiceType, string> = {
  cctv_installation: "CCTV Installation",
  av_solution: "AV Solution",
  access_control: "Access Control",
  wifi_networking: "WiFi & Networking",
  cabling: "Cabling",
  intercom_epabx: "Intercom / EPABX",
  video_door_phone: "Video Door Phone",
  cctv_backup_certified: "CCTV Backup (Form 65B)",
};

export type JobPriority = "standard" | "urgent";

export interface TimelineEvent {
  id: string;
  status: JobStatus;
  timestamp: string; // ISO
  note?: string;
}

export interface Customer {
  name: string;
  phone: string;
  address: string;
  locality: string;
  mapUrl?: string;
}

export interface Job {
  id: string;
  code: string; // human-readable job code, e.g. FDS-2201
  productName: string; // real Fuds catalog line item, e.g. "DVR / NVR Installation"
  priceInr: number;
  customer: Customer;
  serviceType: ServiceType;
  status: JobStatus;
  priority: JobPriority;
  scheduledWindow: string; // e.g. "10:00 AM – 12:00 PM"
  scheduledDate: string; // ISO date
  estimatedDurationMins: number;
  distanceKm: number;
  requestNotes: string;
  timeline: TimelineEvent[];
  /** Jobs where Fuds' product is the compliance record itself (e.g. Form 65B backup) */
  certificateEligible: boolean;
  completion?: {
    technicianNotes: string;
    photoUrls: string[];
    signatureDataUrl: string | null;
    completedAt: string;
    customerNotified: boolean;
  };
}

export interface Technician {
  name: string;
  employeeId: string;
  avatarInitials: string;
  todayJobsTotal: number;
  todayJobsCompleted: number;
  role: string;
  phone: string;
  joinedOn: string;
  rating: number;
  certifications: string[];
}
