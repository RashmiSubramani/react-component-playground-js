/* App.jsx */
import { useState } from "react";
import "./styles.css";

const formConfig = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    validations: { required: true, minLength: 3 },
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
    validations: { required: true, pattern: /^\S+@\S+\.\S+$/ },
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter password",
    validations: { required: true, minLength: 6 },
  },
  {
    name: "bio",
    label: "Bio",
    type: "textarea",
    placeholder: "Tell us about yourself",
  },
  {
    name: "gender",
    label: "Gender",
    type: "radio",
    options: ["Male", "Female", "Other"],
    validations: { required: true },
  },
  {
    name: "hobbies",
    label: "Hobbies",
    type: "checkbox",
    options: ["Reading", "Traveling", "Gaming", "Cooking"],
  },
  {
    name: "country",
    label: "Country",
    type: "select",
    options: ["USA", "India", "UK", "Canada"],
    validations: { required: true },
  },
  {
    name: "skills",
    label: "Skills",
    type: "multi-select",
    options: ["React", "Node", "Python", "Java"],
  },
];

const DynamicForm = ({ config }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleCheckboxChange = (name, option) => {
    const currentValues = formData[name] || [];
    if (currentValues.includes(option)) {
      handleChange(
        name,
        currentValues.filter((v) => v !== option)
      );
    } else {
      handleChange(name, [...currentValues, option]);
    }
  };

  const validateField = (field, value) => {
    const { validations } = field;
    if (!validations) return "";
    if (validations.required && (!value || value.length === 0))
      return "This field is required";
    if (validations.minLength && value.length < validations.minLength)
      return `Minimum length is ${validations.minLength}`;
    if (validations.pattern && !validations.pattern.test(value))
      return "Invalid format";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    config.forEach((field) => {
      const error = validateField(field, formData[field.name]);
      if (error) newErrors[field.name] = error;
    });

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    console.log("Form Submitted:", formData);
    alert("Form submitted successfully!");
  };

  const renderField = (field) => {
    const { name, type, options, placeholder } = field;
    const value = formData[name] || "";

    switch (type) {
      case "text":
      case "email":
      case "password":
        return (
          <input
            id={name}
            className={`df-input ${errors[name] ? "df-error-input" : ""}`}
            type={type}
            value={value}
            placeholder={placeholder || ""}
            onChange={(e) => handleChange(name, e.target.value)}
          />
        );

      case "textarea":
        return (
          <textarea
            id={name}
            className={`df-input ${errors[name] ? "df-error-input" : ""}`}
            value={value}
            placeholder={placeholder || ""}
            onChange={(e) => handleChange(name, e.target.value)}
          />
        );

      case "select":
        return (
          <select
            id={name}
            className={`df-input ${errors[name] ? "df-error-input" : ""}`}
            value={value}
            onChange={(e) => handleChange(name, e.target.value)}
          >
            <option value="">Select</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      case "radio":
        return (
          <div className="df-radio-group">
            {options.map((opt) => (
              <label key={opt} className="df-radio-label">
                <input
                  type="radio"
                  name={name}
                  value={opt}
                  checked={value === opt}
                  onChange={(e) => handleChange(name, e.target.value)}
                />
                {opt}
              </label>
            ))}
          </div>
        );

      case "checkbox":
      case "multi-select":
        return (
          <div className="df-checkbox-group">
            {options.map((opt) => (
              <label key={opt} className="df-checkbox-label">
                <input
                  type="checkbox"
                  value={opt}
                  checked={value.includes(opt)}
                  onChange={() => handleCheckboxChange(name, opt)}
                />
                {opt}
              </label>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <form className="df-container" onSubmit={handleSubmit}>
      <h2 className="df-title">Dynamic Form</h2>

      {config.map((field) => (
        <div className="df-group" key={field.name}>
          <label htmlFor={field.name} className="df-label">
            {field.label}
          </label>
          {renderField(field)}
          {errors[field.name] && (
            <span className="df-error">{errors[field.name]}</span>
          )}
        </div>
      ))}

      <button type="submit" className="df-btn">
        Submit
      </button>
    </form>
  );
};

export default function DynamicFormWrapper() {
  return <DynamicForm config={formConfig} />;
}
