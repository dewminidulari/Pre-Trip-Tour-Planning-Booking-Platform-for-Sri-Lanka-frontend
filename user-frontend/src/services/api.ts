import {
  KPI_STATS,
  POPULAR_DESTINATIONS,
  RECOMMENDED_EXPERIENCES,
  TRIPS,
} from "../data/mockDashboard";
import type {
  DestinationItem,
  ExperienceItem,
  KpiStat,
  TripItem,
} from "../types/dashboard";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8082";

async function fetchWithFallback<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`);
    if (!response.ok) {
      return fallback;
    }
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export function getDashboardKpis(): Promise<KpiStat[]> {
  return fetchWithFallback("/api/dashboard/kpis", KPI_STATS);
}

export function getDashboardTrips(): Promise<TripItem[]> {
  return fetchWithFallback("/api/trips", TRIPS);
}

export function getPopularDestinations(): Promise<DestinationItem[]> {
  return fetchWithFallback("/api/destinations/popular", POPULAR_DESTINATIONS);
}

export function getRecommendedExperiences(): Promise<ExperienceItem[]> {
  return fetchWithFallback("/api/experiences/recommended", RECOMMENDED_EXPERIENCES);
}