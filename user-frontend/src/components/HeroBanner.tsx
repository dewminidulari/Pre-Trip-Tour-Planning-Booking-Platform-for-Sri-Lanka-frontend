import React, { useState } from "react";

interface HeroBannerProps {
  onGenerateItinerary?: (payload: {
    destination: string;
    startDate: string;
    duration: string;
    travelStyle: string;
  }) => void;
}

const trustBadges = [
  "Best Price Guarantee",
  "24/7 Island Travel Support",
  "Custom Tailored Itineraries",
  "Certified Local Guides",
  "Flexible Bookings",
];

export const HeroBanner: React.FC<HeroBannerProps> = ({ onGenerateItinerary }) => {
  const [destination, setDestination] = useState("Ella & Hill Country");
  const [startDate, setStartDate] = useState("2026-12-28");
  const [duration, setDuration] = useState("5 Days");
  const [travelStyle, setTravelStyle] = useState("Nature & Culture");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerateItinerary?.({
      destination,
      startDate,
      duration,
      travelStyle,
    });
  };

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: 420,
        backgroundImage:
          "linear-gradient(90deg, rgba(10, 38, 22, 0.84) 0%, rgba(10, 38, 22, 0.52) 55%, rgba(10, 38, 22, 0.25) 100%), url('/assets/ella.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div
        className="section-inner"
        style={{
          paddingTop: 48,
          paddingBottom: 28,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div style={{ maxWidth: 640 }}>
          <p
            style={{
              margin: 0,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#bbf7d0",
            }}
          >
            Sri Lanka Tour Planning &amp; Booking Platform
          </p>
          <h1
            style={{
              margin: "10px 0 12px",
              fontSize: "clamp(2rem, 4vw, 3.1rem)",
              lineHeight: 1.12,
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            Beginning of Your Sri Lankan Journey
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.6,
              color: "#f0fdf4",
            }}
          >
            Plan personalized itineraries, explore cultural landmarks, manage travel
            budgets, and book trips across Sri Lanka.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "#ffffff",
            color: "#14532d",
            borderRadius: 12,
            padding: 12,
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr)) auto",
            gap: 10,
            alignItems: "center",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.18)",
          }}
        >
          <label style={{ display: "flex", flexDirection: "column", gap: 4, padding: "4px 8px" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#14532d" }}>Where to?</span>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Search Destination"
              style={{
                border: "none",
                outline: "none",
                fontSize: 13,
                color: "#374151",
                background: "transparent",
              }}
            />
          </label>

          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              padding: "4px 12px",
              borderLeft: "1px solid #e5e7eb",
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 700, color: "#14532d" }}>Start Date</span>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              style={{
                border: "none",
                outline: "none",
                fontSize: 13,
                color: "#374151",
                background: "transparent",
              }}
            />
          </label>

          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              padding: "4px 12px",
              borderLeft: "1px solid #e5e7eb",
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 700, color: "#14532d" }}>Duration</span>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g., 5 Days"
              style={{
                border: "none",
                outline: "none",
                fontSize: 13,
                color: "#374151",
                background: "transparent",
              }}
            />
          </label>

          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              padding: "4px 12px",
              borderLeft: "1px solid #e5e7eb",
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 700, color: "#14532d" }}>Travel Style</span>
            <select
              value={travelStyle}
              onChange={(e) => setTravelStyle(e.target.value)}
              style={{
                border: "none",
                outline: "none",
                fontSize: 13,
                color: "#374151",
                background: "transparent",
              }}
            >
              <option value="Nature & Culture">Nature &amp; Culture</option>
              <option value="Beaches & Relaxation">Beaches &amp; Relaxation</option>
              <option value="Wildlife Safari">Wildlife Safari</option>
              <option value="Adventure & Trekking">Adventure &amp; Trekking</option>
            </select>
          </label>

          <button
            type="submit"
            style={{
              backgroundColor: "#15803d",
              color: "#ffffff",
              border: "none",
              borderRadius: 8,
              padding: "14px 20px",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Generate Itinerary
          </button>
        </form>
      </div>

      <div
        style={{
          backgroundColor: "rgba(10, 38, 22, 0.72)",
          borderTop: "1px solid rgba(255, 255, 255, 0.16)",
        }}
      >
        <div
          className="section-inner"
          style={{
            minHeight: 42,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
            fontSize: 12,
            color: "#ecfdf5",
          }}
        >
          {trustBadges.map((badge) => (
            <span key={badge}>✓ {badge}</span>
          ))}
        </div>
      </div>
    </section>
  );
};