import { useEffect, useState } from "react";
import { FiClock } from "react-icons/fi";

function LiveDateTimeBadge() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedDate = now.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Colombo",
  });

  const formattedTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Asia/Colombo",
  });

  return (
    <span className="dashboard-date">
      <FiClock size={15} />
      <span>{formattedDate}</span>
      <span className="dashboard-time-divider">•</span>
      <span className="dashboard-time">{formattedTime}</span>
    </span>
  );
}

export default LiveDateTimeBadge;
