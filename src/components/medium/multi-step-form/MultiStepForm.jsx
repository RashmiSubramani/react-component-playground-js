import { useState } from "react";
import "./styles.css";

const MultiStepForm = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const step = steps[currentStep];

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleMultiSelect = (name, option) => {
    const current = formData[name] || [];
    if (current.includes(option)) {
      handleChange(
        name,
        current.filter((v) => v !== option)
      );
    } else {
      handleChange(name, [...current, option]);
    }
  };

  const validateStep = () => {
    const newErrors = {};
    step.fields.forEach((field) => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = "This field is required";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    if (!validateStep()) return;
    console.log("Final Form Data:", formData);
    alert("Form submitted successfully!");
  };

  const renderField = (field) => {
    const value = formData[field.name] || "";

    if (field.type === "text" || field.type === "email") {
      return (
        <input
          className={`msf-input ${errors[field.name] ? "msf-error" : ""}`}
          type={field.type}
          value={value}
          onChange={(e) => handleChange(field.name, e.target.value)}
        />
      );
    }

    if (field.type === "textarea") {
      return (
        <textarea
          className={`msf-input ${errors[field.name] ? "msf-error" : ""}`}
          value={value}
          onChange={(e) => handleChange(field.name, e.target.value)}
        />
      );
    }

    if (field.type === "select") {
      return (
        <select
          className={`msf-input ${errors[field.name] ? "msf-error" : ""}`}
          value={value}
          onChange={(e) => handleChange(field.name, e.target.value)}
        >
          <option value="">Select</option>
          {field.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );
    }

    if (field.type === "multi-select") {
      return (
        <div className="msf-checkbox-group">
          {field.options.map((opt) => (
            <label key={opt} className="msf-checkbox-label">
              <input
                type="checkbox"
                checked={(value || []).includes(opt)}
                onChange={() => handleMultiSelect(field.name, opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="msf-container">
      <h2 className="msf-title">{step.title}</h2>

      {step.fields.map((field) => (
        <div className="msf-group" key={field.name}>
          <label className="msf-label">{field.label}</label>
          {renderField(field)}
          {errors[field.name] && (
            <span className="msf-error-text">{errors[field.name]}</span>
          )}
        </div>
      ))}

      <div className="msf-actions">
        {currentStep > 0 && (
          <button className="msf-btn secondary" onClick={handlePrev}>
            Back
          </button>
        )}

        {currentStep < steps.length - 1 ? (
          <button className="msf-btn" onClick={handleNext}>
            Next
          </button>
        ) : (
          <button className="msf-btn" onClick={handleSubmit}>
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default function MultiStepFormWrapper() {
  const stepsConfig = [
    {
      title: "Personal Info",
      fields: [
        { name: "fullName", label: "Full Name", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
      ],
    },
    {
      title: "Profile",
      fields: [
        {
          name: "gender",
          label: "Gender",
          type: "select",
          options: ["Male", "Female", "Other"],
          required: true,
        },
        {
          name: "skills",
          label: "Skills",
          type: "multi-select",
          options: ["React", "Node", "Java", "Python"],
        },
      ],
    },
    {
      title: "Confirmation",
      fields: [{ name: "bio", label: "Bio", type: "textarea" }],
    },
  ];
  return <MultiStepForm steps={stepsConfig} />;
}
