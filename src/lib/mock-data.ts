import { Job, Technician } from "./types";

export const technician: Technician = {
  name: "Arjun Mehta",
  employeeId: "FDS-T-0142",
  avatarInitials: "AM",
  todayJobsTotal: 6,
  todayJobsCompleted: 2,
  role: "Field Technician — CCTV & Networking",
  phone: "+91 98330 41127",
  joinedOn: "2023-03-14",
  rating: 4.8,
  certifications: ["CCTV Installation", "Networking", "Access Control", "AV Systems"],
};

// Jobs closed per day, Mon–Sun, for the "this week" panel on the dashboard
export const weeklyCompletions = [5, 7, 4, 6, 8, 2, 0];
export const weeklyLabels = ["M", "T", "W", "T", "F", "S", "S"];

const today = new Date().toISOString().split("T")[0];

export const jobs: Job[] = [
  {
    id: "j1",
    code: "FDS-2201",
    productName: "HD Camera Installation",
    priceInr: 499,
    customer: {
      name: "Priya Nair",
      phone: "+91 98200 11234",
      address: "B-1204, Hiranandani Meadows, Thane West",
      locality: "Thane West",
    },
    serviceType: "cctv_installation",
    status: "working",
    priority: "standard",
    scheduledWindow: "9:00 AM – 10:30 AM",
    scheduledDate: today,
    estimatedDurationMins: 90,
    distanceKm: 4.2,
    requestNotes:
      "4x HD camera setup — 2 outdoor, 2 indoor. Customer wants app access configured on two phones.",
    certificateEligible: false,
    timeline: [
      { id: "t1", status: "assigned", timestamp: `${today}T07:30:00` },
      { id: "t2", status: "travelling", timestamp: `${today}T08:35:00` },
      { id: "t3", status: "reached", timestamp: `${today}T09:02:00` },
      { id: "t4", status: "working", timestamp: `${today}T09:15:00` },
    ],
  },
  {
    id: "j2",
    code: "FDS-2202",
    productName: "WiFi & Networking Solution",
    priceInr: 1999,
    customer: {
      name: "Karan Shah",
      phone: "+91 90040 55621",
      address: "Shop 14, Neelkanth Business Park, Vikhroli West",
      locality: "Vikhroli West",
    },
    serviceType: "wifi_networking",
    status: "assigned",
    priority: "urgent",
    scheduledWindow: "11:00 AM – 12:00 PM",
    scheduledDate: today,
    estimatedDurationMins: 60,
    distanceKm: 7.8,
    requestNotes:
      "Office WiFi keeps dropping under load, 12 devices connected. Customer flagged urgent — client demo at 2 PM.",
    certificateEligible: false,
    timeline: [{ id: "t1", status: "assigned", timestamp: `${today}T07:45:00` }],
  },
  {
    id: "j3",
    code: "FDS-2203",
    productName: "Access Controller Installation",
    priceInr: 1499,
    customer: {
      name: "The Malhotra Residence",
      phone: "+91 98211 87345",
      address: "14, Carter Road, Bandra West",
      locality: "Bandra West",
    },
    serviceType: "access_control",
    status: "assigned",
    priority: "standard",
    scheduledWindow: "1:00 PM – 2:00 PM",
    scheduledDate: today,
    estimatedDurationMins: 45,
    distanceKm: 12.1,
    requestNotes:
      "Replace existing deadbolt with HID access controller. Customer already has the unit — installation and app pairing only.",
    certificateEligible: false,
    timeline: [{ id: "t1", status: "assigned", timestamp: `${today}T07:45:00` }],
  },
  {
    id: "j4",
    code: "FDS-2204",
    productName: "Ceiling Speaker Installation",
    priceInr: 799,
    customer: {
      name: "Ritesh & Sonal Kapadia",
      phone: "+91 99870 22190",
      address: "Flat 802, Lodha Splendora, Thane",
      locality: "Thane",
    },
    serviceType: "av_solution",
    status: "assigned",
    priority: "standard",
    scheduledWindow: "3:00 PM – 4:30 PM",
    scheduledDate: today,
    estimatedDurationMins: 90,
    distanceKm: 5.6,
    requestNotes:
      "Ceiling speaker install across living room + 2 bedrooms, wired to existing AV receiver.",
    certificateEligible: false,
    timeline: [{ id: "t1", status: "assigned", timestamp: `${today}T07:45:00` }],
  },
  {
    id: "j5",
    code: "FDS-2190",
    productName: "Video Door Phone Installation",
    priceInr: 1299,
    customer: {
      name: "Deepak Joshi",
      phone: "+91 98192 44012",
      address: "23, Sai Baba Nagar, Borivali West",
      locality: "Borivali West",
    },
    serviceType: "video_door_phone",
    status: "completed",
    priority: "standard",
    scheduledWindow: "7:30 AM – 8:15 AM",
    scheduledDate: today,
    estimatedDurationMins: 45,
    distanceKm: 2.9,
    requestNotes: "Install video door phone at main entrance, link to living room monitor.",
    certificateEligible: false,
    timeline: [
      { id: "t1", status: "assigned", timestamp: `${today}T06:30:00` },
      { id: "t2", status: "travelling", timestamp: `${today}T06:50:00` },
      { id: "t3", status: "reached", timestamp: `${today}T07:25:00` },
      { id: "t4", status: "working", timestamp: `${today}T07:32:00` },
      { id: "t5", status: "completed", timestamp: `${today}T08:10:00` },
    ],
    completion: {
      technicianNotes:
        "Installed and tested. Customer confirmed video + audio working on monitor.",
      photoUrls: [],
      signatureDataUrl: null,
      completedAt: `${today}T08:10:00`,
      customerNotified: true,
    },
  },
  {
    id: "j6",
    code: "FDS-2185",
    productName: "CCTV Old Recording Checking and Backup — Form 65B Certification",
    priceInr: 2499,
    customer: {
      name: "Anjali Desai",
      phone: "+91 90220 76543",
      address: "12A, Green Acres, Andheri East",
      locality: "Andheri East",
    },
    serviceType: "cctv_backup_certified",
    status: "completed",
    priority: "standard",
    scheduledWindow: "6:00 AM – 7:00 AM",
    scheduledDate: today,
    estimatedDurationMins: 60,
    distanceKm: 3.4,
    requestNotes:
      "Customer needs 30 days of footage recovered and backed up, with a signed Form 65B certificate for a housing-society dispute.",
    certificateEligible: true,
    timeline: [
      { id: "t1", status: "assigned", timestamp: `${today}T05:00:00` },
      { id: "t2", status: "completed", timestamp: `${today}T06:55:00` },
    ],
    completion: {
      technicianNotes:
        "Recovered and backed up 30 days of footage to customer's drive. Verified playback before handover.",
      photoUrls: [],
      signatureDataUrl: null,
      completedAt: `${today}T06:55:00`,
      customerNotified: true,
    },
  },
];

export function getNextJob(): Job | undefined {
  const active = jobs.find(
    (j) => j.status === "working" || j.status === "reached" || j.status === "travelling"
  );
  if (active) return active;
  return jobs.find((j) => j.status === "assigned");
}

export function getJobById(id: string): Job | undefined {
  return jobs.find((j) => j.id === id);
}
