import React from "react";
import { KPI_STATS } from "../data/mockDashboard";
import type { KpiStat } from "../types/dashboard";

interface KpiStripProps {
  stats?: KpiStat[];
}

export const KpiStrip: React.FC<KpiStripProps> = ({ stats = KPI_STATS }) => {
  return (
    <section
      aria-label="Trip summary metrics"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 16,
      }}
    >
      {stats.map((item) => (
        <div
          key={item.label}
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: 12,
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 600, color: "#4b5563" }}>
            {item.label}
          </span>
          <strong style={{ fontSize: 18, fontWeight: 800, color: "#14532d" }}>
            {item.value}
          </strong>
          <span style={{ fontSize: 12, color: "#6b7280" }}>{item.subtitle}</span>
        </div>
      ))}
    </section>
  );
};