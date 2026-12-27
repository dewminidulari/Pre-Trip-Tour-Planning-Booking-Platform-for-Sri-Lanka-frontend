export type TripStatus = "Upcoming" | "Draft" | "Saved" | "Past";

export interface TripItem {
  id: string;
  title: string;
  status: TripStatus;
  durationLabel: string;
  dateRange: string;
  travelers: string;
  budgetLabel: string;
  imageUrl: string;
}

export interface KpiStat {
  label: string;
  value: string;
  subtitle: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  rating: number;
  imageUrl: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  rating: number;
  category: string;
  imageUrl: string;
}