import React from "react";
import { RECOMMENDED_EXPERIENCES } from "../data/mockDashboard";
import type { ExperienceItem } from "../types/dashboard";

interface PlannerSidebarProps {
  experiences?: ExperienceItem[];
}

const toolkitActions = [
  "Track Budget",
  "Add Hotel Booking",
  "Hire Local Driver",
  "Currency Converter",
  "Weather Forecast",
];

export const PlannerSidebar: React.FC<PlannerSidebarProps> = ({
  experiences = RECOMMENDED_EXPERIENCES,
}) => {
  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: 16,
        }}
      >
        <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 700, color: "#14532d" }}>
          Quick Planner Toolkit
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {toolkitActions.map((action) => (
            <button
              key={action}
              type="button"
              style={{
                backgroundColor: "#fefce8",
                color: "#14532d",
                border: "1px solid #d1d5db",
                borderRadius: 8,
                padding: "8px 10px",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                textAlign: "center",
              }}
            >
              {action}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: 16,
        }}
      >
        <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 700, color: "#14532d" }}>
          Recommended Experiences For You
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {experiences.map((exp) => (
            <div
              key={exp.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                paddingBottom: 8,
                borderBottom: "1px solid #f3f4f6",
              }}
            >
              <img
                src={exp.imageUrl}
                alt={exp.title}
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 8,
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#14532d" }}>
                  {exp.title}
                </div>
                <div style={{ fontSize: 11, color: "#6b7280" }}>
                  ★ {exp.rating.toFixed(1)} • {exp.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: 16,
        }}
      >
        <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 700, color: "#14532d" }}>
          Weather &amp; Local Travel Tips
        </h3>
        <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 600, color: "#14532d" }}>
          Colombo 29°C • Ella 22°C • Galle 28°C
        </p>
        <p style={{ margin: 0, fontSize: 12, color: "#4b5563", lineHeight: 1.5 }}>
          Tip: Book Colombo–Ella scenic train seats early, especially during peak weekends.
        </p>
      </div>
    </aside>
  );
};