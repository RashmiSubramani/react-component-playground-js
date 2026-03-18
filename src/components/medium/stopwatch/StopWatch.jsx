import React, { useEffect, useState } from "react";
import "./styles.css";

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [isRunning]);

  function startTimer() {
    setIsRunning(true);
  }

  function stopTimer() {
    setIsRunning(false);
  }

  function resetTimer() {
    setIsRunning(false);
    setSeconds(0);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Time: {seconds}s</h1>

      <button onClick={startTimer} className="actionButton">
        Start
      </button>
      <button onClick={stopTimer} className="actionButton">
        Stop
      </button>
      <button onClick={resetTimer} className="actionButton">
        Reset
      </button>
    </div>
  );
}

export default Stopwatch;
