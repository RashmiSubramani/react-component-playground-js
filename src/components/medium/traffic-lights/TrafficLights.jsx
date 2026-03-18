import { useState, useEffect } from "react";
import "./styles.css";

const TrafficLights = () => {
  const [active, setActive] = useState("Red");

  useEffect(() => {
    const timer = setTimeout(() => {
      setActive("Yellow");
      setTimeout(() => {
        setActive("Green");
        setTimeout(() => {
          setActive("Red");
        }, 2000);
      }, 1000);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <div>
      <h2 data-testid="title">Traffic Lights</h2>
      <div
        className="traffic-light"
        id="traffic-light"
        data-testid="traffic-light"
      >
        <div
          id="red-light"
          data-testid="red-light"
          className={`circle ${active === "Red" && "red-on"}`}
        ></div>
        <div
          id="yellow-light"
          data-testid="yellow-light"
          className={`circle ${active === "Yellow" && "yellow-on"}`}
        ></div>
        <div
          id="green-light"
          data-testid="green-light"
          className={`circle ${active === "Green" && "green-on"}`}
        ></div>
      </div>
    </div>
  );
};

export default TrafficLights;
