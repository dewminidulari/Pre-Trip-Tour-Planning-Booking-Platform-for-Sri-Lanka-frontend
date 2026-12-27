import React from "react";
import { POPULAR_DESTINATIONS } from "../data/mockDashboard";
import type { DestinationItem } from "../types/dashboard";

interface DestinationsRowProps {
  destinations?: DestinationItem[];
}

export const DestinationsRow: React.FC<DestinationsRowProps> = ({
  destinations = POPULAR_DESTINATIONS,
}) => {
  return (
    <section
      aria-label="Explore popular destinations"
      style={{
        marginTop: 20,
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
          marginBottom: 14,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#14532d" }}>
          Explore Popular Destinations
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 12,
        }}
      >
        {destinations.map((dest) => (
          <div
            key={dest.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 10,
              overflow: "hidden",
              backgroundColor: "#fefce8",
            }}
          >
            <img
              src={dest.imageUrl}
              alt={dest.name}
              style={{ width: "100%", height: 92, objectFit: "cover", display: "block" }}
            />
            <div
              style={{
                padding: "8px 10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 13,
              }}
            >
              <span style={{ fontWeight: 700, color: "#14532d" }}>{dest.name}</span>
              <span style={{ fontWeight: 600, color: "#15803d" }}>★ {dest.rating.toFixed(1)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};