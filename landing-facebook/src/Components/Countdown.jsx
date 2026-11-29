import { useEffect, useState } from "react";

function getTimeLeft(endsAt) {
  const ms = Math.max(0, new Date(endsAt) - new Date());
  return {
    j: Math.floor(ms / 86400000),
    h: Math.floor(ms / 3600000) % 24,
    min: Math.floor(ms / 60000) % 60,
    s: Math.floor(ms / 1000) % 60,
  };
}

export default function Countdown({ endsAt, label = "Offre limitée" }) {
  const [time, setTime] = useState(getTimeLeft(endsAt));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(endsAt)), 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  return (
    <div className="countdown">
      <span className="countdown-label">⏳ {label}</span>
      <div className="countdown-units">
        {Object.entries(time).map(([unit, value]) => (
          <div key={unit} className="unit">
            <strong>{String(value).padStart(2, "0")}</strong>
            <small>{unit}</small>
          </div>
        ))}
      </div>
    </div>
  );
}