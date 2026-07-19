import { JobStatus, ServiceType } from "./types";
import {
  Camera,
  Wifi,
  KeyRound,
  Video,
  Speaker,
  Cable,
  PhoneCall,
  ShieldCheck,
  Clock,
  Navigation,
  MapPin,
  Wrench,
  CheckCircle2,
} from "lucide-react";

export const SERVICE_ICON: Record<ServiceType, typeof Camera> = {
  cctv_installation: Camera,
  av_solution: Speaker,
  access_control: KeyRound,
  wifi_networking: Wifi,
  cabling: Cable,
  intercom_epabx: PhoneCall,
  video_door_phone: Video,
  cctv_backup_certified: ShieldCheck,
};

export const STATUS_ICON: Record<JobStatus, typeof Clock> = {
  assigned: Clock,
  travelling: Navigation,
  reached: MapPin,
  working: Wrench,
  completed: CheckCircle2,
};

export const STATUS_BADGE_VARIANT: Record<
  JobStatus,
  "neutral" | "amber" | "green" | "blue"
> = {
  assigned: "neutral",
  travelling: "blue",
  reached: "blue",
  working: "amber",
  completed: "green",
};
