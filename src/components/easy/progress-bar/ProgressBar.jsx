import { useEffect, useState } from "react";
import "./styles.css";

/**
 * Steps to build ProgressBar component:
 * i) Create UI - outer and inner containers
 * ii) Give dynamic width for inner container to fill - width: `${percentage}%`
 * iii) Edge case : lesser percentages are not seen correctly - fix that with condition -  color: percentage < 5 ? "black" : "white",
 * iv) Accessibility
 * v) Add animation transform: `translateX(${percentage - 100}%)`,
 * vi) since we have added transLateX in styles, the filled bar moved to the left so need to push content to right end
 * vii) initially animatedProgress will be 0, after 100ms delay, animatedProgress will be set value and rendered
 */

// Demo component showing multiple progress bars at different percentages
export default function ProgressBar() {
  const bars = [
    1, 2, 3, 4, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90, 100,
  ];
  return (
    <>
      {bars.map((bar, index) => (
        <Progress percentage={bar} key={index} />
      ))}
    </>
  );
}

// Individual progress bar component
function Progress({ percentage }) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  //initially animatedProgress will be 0, after 100ms delay, animatedProgress will be set value and rendered
  useEffect(() => {
    setTimeout(() => setAnimatedProgress(percentage), 100);
  }, [percentage]);

  return (
    <div className="pb-wrapper">
      {/* Outer container - defines progress bar boundaries */}
      <div className="pb-outer">
        {/* Inner container - fills based on percentage with smooth animation */}
        <div
          className="pb-inner"
          style={{
            // width: `${percentage}%`, //If we use animatedProgress here, it is not a performant way as browser needs to repaint again and again. So to do in better way, use animations. and ui will not jitter when you use animation
            color: animatedProgress < 5 ? "black" : "white", // Dark text for low percentages
            transform: `translateX(${animatedProgress - 100}%)`, //transllateX : -25% --> will move the entire bar 25% left which makes us see 75% filled bar
          }}
          role="progressbar"
          area-valuemin="0"
          area-valuemax="100"
          area-valuenow={percentage}
        >
          {percentage}%
        </div>
      </div>
    </div>
  );
}
