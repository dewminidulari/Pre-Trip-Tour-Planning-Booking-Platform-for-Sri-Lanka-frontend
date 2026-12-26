export type ActivityCategory =
  | "Water Sports"
  | "Adventure"
  | "Wildlife"
  | "Cultural"
  | "Wellness";

export type ActivityDifficulty = "Easy" | "Moderate" | "Hard";
export type ActivityStatus = "Available" | "Draft" | "Disabled";

export interface Activity {
  id: string;
  name: string;
  destinationId: string;
  destinationName: string;
  category: ActivityCategory;
  priceUsd: number;
  duration: string;
  difficulty: ActivityDifficulty;
  description: string;
  status: ActivityStatus;
  images: string[];
}

export interface ActivityFormValues {
  name: string;
  destinationId: string;
  category: ActivityCategory;
  priceUsd: string;
  duration: string;
  difficulty: ActivityDifficulty;
  description: string;
  status: Exclude<ActivityStatus, "Disabled">;
  imageInput: string;
  images: string[];
}

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  "Water Sports",
  "Adventure",
  "Wildlife",
  "Cultural",
  "Wellness",
];

// Later replace with destinations fetched from your Spring Boot backend
export const ACTIVITY_DESTINATION_OPTIONS = [
  { id: "DST-01", name: "Sigiriya Lion Rock" },
  { id: "DST-02", name: "Ella & Nine Arches" },
  { id: "DST-03", name: "Galle Dutch Fort" },
  { id: "DST-04", name: "Mirissa Beach" },
];

export const ACTIVITY_FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='360' viewBox='0 0 600 360'%3E%3Crect width='600' height='360' fill='%23ecfccb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2314532d' font-family='sans-serif' font-size='22' font-weight='600'%3ECeylon Compass Activity%3C/text%3E%3C/svg%3E";