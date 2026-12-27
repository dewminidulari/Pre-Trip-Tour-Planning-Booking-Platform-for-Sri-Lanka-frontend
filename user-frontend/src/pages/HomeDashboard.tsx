import React from "react";
import { Navbar } from "../components/Navbar";
import { HeroBanner } from "../components/HeroBanner";
import { KpiStrip } from "../components/KpiStrip";
import { TripsSection } from "../components/TripsSection";
import { DestinationsRow } from "../components/DestinationsRow";
import { PlannerSidebar } from "../components/PlannerSidebar";

export const HomeDashboard: React.FC = () => {
  return (
    <div id="top" className="page-shell">
      <Navbar />
      <HeroBanner />

      <main className="section-inner" style={{ paddingTop: 20, paddingBottom: 40 }}>
        <KpiStrip />

        <div className="dashboard-grid" style={{ marginTop: 24 }}>
          <div>
            <TripsSection />
            <DestinationsRow />
          </div>
          <PlannerSidebar />
        </div>
      </main>
    </div>
  );
};