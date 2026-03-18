import { useState } from "react";
import "./styles.css";

/**
 * Tooltip Component
 * @param {string} content - Text to show inside tooltip
 * @param {ReactNode} children - Element on which tooltip appears
 */
const Tooltip = ({ content, children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <span
      className="tt-wrapper"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)} // keyboard support
      onBlur={() => setVisible(false)}
      tabIndex={0}
    >
      {children}

      {visible && <span className="tt-tooltip">{content}</span>}
    </span>
  );
};

function TooltipWrapper() {
  return (
    <div className="tt-demo">
      <Tooltip content="This is a tooltip">
        <button>Hover me</button>
      </Tooltip>

      <br />
      <br />

      <Tooltip content="More info here">
        <span className="tt-underline">Hover text</span>
      </Tooltip>
    </div>
  );
}

export default TooltipWrapper;
