import React from "react";

const navItems = [
  "Home",
  "My Trips",
  "Itineraries",
  "Explore Sri Lanka",
  "Destinations",
  "Budget Planner",
  "Bookings",
  "Reviews",
  "Support",
];

export const Navbar: React.FC = () => {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        width: "100%",
        backgroundColor: "#fefce8",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <div
        className="section-inner"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          minHeight: 64,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <a
            href="#top"
            style={{
              color: "#14532d",
              fontWeight: 800,
              fontSize: 18,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            CeylonRoute
          </a>

          <nav style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            {navItems.map((item, idx) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                style={{
                  color: "#14532d",
                  fontSize: 13,
                  fontWeight: idx === 0 ? 700 : 500,
                  textDecoration: "none",
                  borderBottom: idx === 0 ? "2px solid #14532d" : "2px solid transparent",
                  paddingBottom: 2,
                }}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "#14532d", fontSize: 13, fontWeight: 600 }}>
            Ayubowan, Tharushi!
          </span>
          <button
            type="button"
            style={{
              backgroundColor: "#15803d",
              color: "#ffffff",
              border: "none",
              borderRadius: 8,
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            + Plan New Trip
          </button>
        </div>
      </div>
    </header>
  );
};