import type {
  DestinationItem,
  ExperienceItem,
  KpiStat,
  TripItem,
} from "../types/dashboard";

const makeThumb = (label: string, bgStart: string, bgEnd: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#g)"/>
      <circle cx="515" cy="70" r="95" fill="rgba(255,255,255,0.12)"/>
      <text x="32" y="312" fill="#ffffff" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700">${label}</text>
    </svg>`
  )}`;

export const KPI_STATS: KpiStat[] = [
  { label: "Active Trips", value: "2 Planned", subtitle: "Kandy to Ella, Southern Coast" },
  { label: "Saved Itineraries", value: "5 Drafts", subtitle: "Sigiriya, Nuwara Eliya, Trincomalee" },
  { label: "Next Departure", value: "Dec 28 • Galle Coast (5 Days)", subtitle: "5 Days to Go" },
  { label: "Trip Budget Spent", value: "LKR 84,500", subtitle: "3 Bookings Confirmed" },
];

export const TRIPS: TripItem[] = [
  {
    id: "trip-1",
    title: "Kandy to Ella Scenic Journey",
    status: "Upcoming",
    durationLabel: "Upcoming • 5 Days",
    dateRange: "Dec 28 – Jan 02",
    travelers: "2 Adults",
    budgetLabel: "LKR 45k Budget",
    imageUrl: makeThumb("Kandy - Ella", "#14532d", "#15803d"),
  },
  {
    id: "trip-2",
    title: "Cultural Triangle & Sigiriya",
    status: "Draft",
    durationLabel: "Draft • 4 Days",
    dateRange: "Jan 15 – Jan 19",
    travelers: "Solo",
    budgetLabel: "3 Activities",
    imageUrl: makeThumb("Sigiriya", "#166534", "#4d7c0f"),
  },
  {
    id: "trip-3",
    title: "Southern Coast & Beaches",
    status: "Draft",
    durationLabel: "Draft • 3 Days",
    dateRange: "Feb 05 – Feb 08",
    travelers: "2 Adults",
    budgetLabel: "Ocean View",
    imageUrl: makeThumb("South Coast", "#0f766e", "#14532d"),
  },
  {
    id: "trip-4",
    title: "Yala National Park Wildlife Safari",
    status: "Saved",
    durationLabel: "Saved • 2 Days",
    dateRange: "Mar 12 – Mar 14",
    travelers: "4 Adults",
    budgetLabel: "Safari Jeep",
    imageUrl: makeThumb("Yala Safari", "#3f6212", "#14532d"),
  },
];

export const POPULAR_DESTINATIONS: DestinationItem[] = [
  { id: "dest-1", name: "Ella", rating: 4.9, imageUrl: makeThumb("Ella", "#14532d", "#22c55e") },
  { id: "dest-2", name: "Galle Fort", rating: 4.8, imageUrl: makeThumb("Galle Fort", "#0f766e", "#15803d") },
  { id: "dest-3", name: "Sigiriya", rating: 4.9, imageUrl: makeThumb("Sigiriya", "#365314", "#15803d") },
  { id: "dest-4", name: "Kandy", rating: 4.7, imageUrl: makeThumb("Kandy", "#14532d", "#16a34a") },
  { id: "dest-5", name: "Trincomalee", rating: 4.8, imageUrl: makeThumb("Trincomalee", "#0369a1", "#14532d") },
];

export const RECOMMENDED_EXPERIENCES: ExperienceItem[] = [
  { id: "exp-1", title: "Hill Country Train Ride", rating: 4.9, category: "Scenic", imageUrl: makeThumb("Train", "#14532d", "#15803d") },
  { id: "exp-2", title: "Whale Watching in Mirissa", rating: 4.8, category: "Wildlife", imageUrl: makeThumb("Mirissa", "#0f766e", "#14532d") },
  { id: "exp-3", title: "Dambulla Cave Temple Tour", rating: 4.7, category: "Cultural", imageUrl: makeThumb("Dambulla", "#4d7c0f", "#14532d") },
  { id: "exp-4", title: "Surfing in Arugam Bay", rating: 4.9, category: "Adventure", imageUrl: makeThumb("Arugam Bay", "#0284c7", "#14532d") },
  { id: "exp-5", title: "Sinharaja Rainforest Trek", rating: 4.8, category: "Nature", imageUrl: makeThumb("Sinharaja", "#166534", "#14532d") },
];