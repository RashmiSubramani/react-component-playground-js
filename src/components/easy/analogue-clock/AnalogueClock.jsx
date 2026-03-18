// AnalogueClock.js
import React, { useEffect, useState } from "react";
import "./styles.css";

const AnalogueClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      // Get current local time (browser time)
      const now = new Date();

      setTime(now);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  // Calculate degrees (subtract 90 to make 0° point to 12 o'clock)
  const hourDeg = (hours % 12) * 30 + minutes * 0.5 - 90; // each hour = 30°, each min adds 0.5°
  const minuteDeg = minutes * 6 + seconds * 0.1 - 90; // each min = 6°, each sec adds 0.1°
  const secondDeg = seconds * 6 - 90; // each sec = 6°

  // Generate number positions
  const numbers = [];
  const radius = 120;
  const center = 140;
  for (let i = 1; i <= 12; i++) {
    const angle = (i * 30 * Math.PI) / 180;
    const x = center + radius * Math.sin(angle);
    const y = center - radius * Math.cos(angle);
    numbers.push({ num: i, x, y });
  }

  return (
    <div className="ac-clock">
      <div
        className="ac-hand ac-hour"
        style={{ transform: `rotate(${hourDeg}deg)` }}
      />
      <div
        className="ac-hand ac-minute"
        style={{ transform: `rotate(${minuteDeg}deg)` }}
      />
      <div
        className="ac-hand ac-second"
        style={{ transform: `rotate(${secondDeg}deg)` }}
      />

      <div className="ac-center-dot" />

      {numbers.map(({ num, x, y }) => (
        <div
          key={num}
          className="ac-number"
          style={{ left: `${x}px`, top: `${y}px` }}
        >
          {num}
        </div>
      ))}
    </div>
  );
};

export default AnalogueClock;
