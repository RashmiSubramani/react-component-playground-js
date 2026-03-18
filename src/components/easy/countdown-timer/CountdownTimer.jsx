import { useEffect, useState } from "react";
import "./styles.css";

export default function CountdownTimer() {
  const targetDate = "2026-12-31T23:59:59";
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(targetDate));

  function getTimeLeft(date) {
    const now = new Date().getTime();
    const distance = new Date(date).getTime() - now;

    if (distance < 0) return null;

    return {
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((distance % (1000 * 60)) / 1000),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const updatedTime = getTimeLeft(targetDate);
      setTimeLeft(updatedTime);

      if (!updatedTime) clearInterval(timer);
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) return <div>🎉 Time's up!</div>;

  return (
    <div>
      <button className="ct-timer">{timeLeft.days}d </button>{" "}
      <b className="ct-colon">:</b>
      <button className="ct-timer">{timeLeft.hours}h </button>{" "}
      <span className="ct-colon">:</span>
      <button className="ct-timer"> {timeLeft.minutes}m </button>{" "}
      <span className="ct-colon">:</span>
      <button className="ct-timer">{timeLeft.seconds}s</button>
    </div>
  );
}
