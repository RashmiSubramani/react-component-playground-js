import { useEffect, useState } from "react";
import "./styles.css";

export default function CountUpTimer() {
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setSecondsElapsed((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning]);

  // Convert seconds into hours, minutes, seconds
  const hours = Math.floor(secondsElapsed / 3600);
  const minutes = Math.floor((secondsElapsed % 3600) / 60);
  const seconds = secondsElapsed % 60;

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setSecondsElapsed(0);
  };

  return (
    <div className="cut-wrapper">
      <h1>Count-Up Timer</h1>

      <div className="cut-display">
        {hours.toString().padStart(2, "0")}:
        {minutes.toString().padStart(2, "0")}:
        {seconds.toString().padStart(2, "0")}
      </div>

      <div className="cut-controls">
        <button
          onClick={handleStart}
          disabled={isRunning}
          className="cut-action-btn"
        >
          Start
        </button>

        <button
          onClick={handlePause}
          disabled={!isRunning}
          className="cut-action-btn"
        >
          Pause
        </button>

        <button onClick={handleReset} className="cut-action-btn">
          Reset
        </button>
      </div>
    </div>
  );
}
