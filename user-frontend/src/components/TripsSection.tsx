import React, { useMemo, useState } from "react";
import { TRIPS } from "../data/mockDashboard";
import type { TripItem, TripStatus } from "../types/dashboard";

interface TripsSectionProps {
  trips?: TripItem[];
}

type FilterTab = "All" | TripStatus;

const TABS: { label: string; value: FilterTab }[] = [
  { label: "All Trips", value: "All" },
  { label: "Upcoming", value: "Upcoming" },
  { label: "Drafts", value: "Draft" },
  { label: "Saved", value: "Saved" },
  { label: "Past", value: "Past" },
];

export const TripsSection: React.FC<TripsSectionProps> = ({ trips = TRIPS }) => {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const filteredTrips = useMemo(() => {
    if (activeTab === "All") return trips;
    return trips.filter((trip) => trip.status === activeTab);
  }, [trips, activeTab]);

  return (
    <section
      aria-label="My trips and itineraries"
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 20,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 14,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#14532d" }}>
          My Trips &amp; Itineraries
        </h2>
        <a
          href="#all-trips"
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "#15803d",
            textDecoration: "none",
          }}
        >
          View All Trips (8) →
        </a>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          borderBottom: "1px solid #e5e7eb",
          paddingBottom: 10,
          marginBottom: 18,
          flexWrap: "wrap",
        }}
      >
        {TABS.map((tab) => {
          const count =
            tab.value === "All"
              ? trips.length
              : trips.filter((t) => t.status === tab.value).length;
          const isActive = activeTab === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveTab(tab.value)}
              style={{
                background: "none",
                border: "none",
                padding: "4px 2px",
                fontSize: 13,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "#14532d" : "#6b7280",
                borderBottom: isActive
                  ? "2px solid #14532d"
                  : "2px solid transparent",
                cursor: "pointer",
              }}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {filteredTrips.length === 0 ? (
        <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
          No trips in this category yet.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 14,
          }}
        >
          {filteredTrips.map((trip) => (
            <article
              key={trip.id}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 10,
                overflow: "hidden",
                backgroundColor: "#ffffff",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                className="trip-thumb"
                style={{
                  position: "relative",
                  width: "100%",
                  height: 120,
                  overflow: "hidden",
                  backgroundColor: "#dcfce7",
                }}
              >
                <img
                  src={trip.imageUrl}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    backgroundColor: "rgba(20, 83, 45, 0.92)",
                    color: "#ffffff",
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "3px 8px",
                    borderRadius: 999,
                  }}
                >
                  {trip.durationLabel}
                </span>
              </div>

              <div
                style={{
                  padding: 12,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  flex: 1,
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#14532d",
                  }}
                >
                  {trip.title}
                </h3>
                <p style={{ margin: 0, fontSize: 12, color: "#6b7280" }}>
                  {trip.dateRange} • {trip.travelers} • {trip.budgetLabel}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    marginTop: "auto",
                    paddingTop: 8,
                  }}
                >
                  <button
                    type="button"
                    style={{
                      flex: 1,
                      padding: "6px 8px",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#14532d",
                      backgroundColor: "#fefce8",
                      border: "1px solid #d1d5db",
                      borderRadius: 6,
                      cursor: "pointer",
                    }}
                  >
                    View Plan
                  </button>
                  <button
                    type="button"
                    style={{
                      flex: 1,
                      padding: "6px 8px",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#ffffff",
                      backgroundColor: "#15803d",
                      border: "none",
                      borderRadius: 6,
                      cursor: "pointer",
                    }}
                  >
                    Manage
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};