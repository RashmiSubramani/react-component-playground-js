import { useState } from "react";
import "./styles.css";

/**
 * Slider Component
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @param {number} step - Increment step
 */
const Slider = ({ min = 0, max = 100, step = 1 }) => {
  //step = smallest increment allowed between values
  const [value, setValue] = useState(50);

  const handleChange = (e) => {
    setValue(Number(e.target.value));
  };

  return (
    <div className="sld-container">
      <label className="sld-label">
        Value: <strong>{value}</strong>
      </label>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        className="sld-input"
      />

      <div className="sld-range">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
};

function SliderWrapper() {
  return (
    <div>
      <h2>React Slider</h2>
      <Slider min={0} max={100} step={5} />
    </div>
  );
}

export default SliderWrapper;
