/* eslint-disable react/prop-types */

import { useEffect, useRef, useState } from "react";
import { FiCheck } from "react-icons/fi";
import "./styles.css";

/**
 * Steps :
 * 1. Render step indicators based on stepsConfig
 * 2. Add css for step no, step name, active step, completed step
 * 3. Add Next button to navigate steps
 * 4. Render body component of active step
 * 5. handleNext to move to next step
 * 6. Add progress bar that fills based on current step
 * 7. Calculate margins for progress bar alignment
 */
const Stepper = () => {
  const stepsConfig = [
    {
      name: "Customer Info",
      Component: () => <div>Provide your contact details.</div>,
    },
    {
      name: "Shipping Info",
      Component: () => <div>Enter your shipping address.</div>,
    },
    {
      name: "Payment",
      Component: () => <div>Complete payment for your order.</div>,
    },
    {
      name: "Delivered",
      Component: () => <div> Your order has been delivered.</div>,
    },
  ];
  // Tracks the currently active step (1-based index)
  const [currentStep, setCurrentStep] = useState(1);

  // Indicates whether all steps are completed
  const [isComplete, setIsComplete] = useState(false);

  // Stores left and right margins for progress bar alignment
  // Needed to center the progress bar between step indicators
  const [margins, setMargins] = useState({
    marginLeft: 0,
    marginRight: 0,
  });

  // Holds references to each step DOM element
  // Used to calculate their widths dynamically
  const stepRef = useRef([]);

  // Calculate margins once the step elements are rendered
  // This ensures the progress bar aligns perfectly with step centers
  useEffect(() => {
    setMargins({
      marginLeft: stepRef.current[0].offsetWidth / 2,
      marginRight: stepRef.current[stepsConfig.length - 1].offsetWidth / 2,
    });
  }, [stepRef, stepsConfig.length]);

  // If no steps are provided, render nothing
  if (!stepsConfig.length) {
    return <></>;
  }

  // Handles advancing to the next step
  const handleNext = () => {
    setCurrentStep((prevStep) => {
      // If last step is reached, mark the stepper as complete
      if (prevStep === stepsConfig.length) {
        setIsComplete(true);
        return prevStep;
      }
      // Otherwise, move to the next step
      return prevStep + 1;
    });
  };

  // Calculates progress bar width as a percentage
  // Based on current step position relative to total steps
  const calculateProgressBarWidth = () => {
    return ((currentStep - 1) / (stepsConfig.length - 1)) * 100;
  };

  // Dynamically render the component associated with the active step
  const ActiveComponent = stepsConfig[currentStep - 1]?.Component;

  return (
    <>
      {/* Stepper header */}
      <div className="stp-stepper">
        {stepsConfig.map((step, index) => {
          return (
            <div
              key={step.name}
              // Store DOM reference for width calculation
              ref={(el) => (stepRef.current[index] = el)}
              className={`stp-step
                ${currentStep > index + 1 || isComplete ? "stp-complete" : ""}
                ${currentStep === index + 1 ? "stp-active" : ""}
              `}
            >
              {/* Step circle */}
              <div className="stp-step-number">
                {/* Show checkmark for completed steps */}
                {currentStep > index + 1 || isComplete ? (
                  <FiCheck />
                ) : (
                  index + 1
                )}
              </div>

              {/* Step label */}
              <div className="stp-step-name">{step.name}</div>
            </div>
          );
        })}

        {/* Progress bar container */}
        <div
          className="stp-progress-bar"
          style={{
            // Width excludes half-width of first and last step
            width: `calc(100% - ${margins.marginLeft + margins.marginRight}px)`,
            marginLeft: margins.marginLeft,
            marginRight: margins.marginRight,
          }}
        >
          {/* Actual progress */}
          <div
            className="stp-progress"
            style={{ width: `${calculateProgressBarWidth()}%` }}
          ></div>
        </div>
      </div>

      {/* Render current step's content */}
      <ActiveComponent />

      {/* Navigation button */}
      {!isComplete && (
        <button className="stp-btn" onClick={handleNext}>
          {currentStep === stepsConfig.length ? "Finish" : "Next"}
        </button>
      )}
    </>
  );
};

export default Stepper;
