/* eslint-disable react/prop-types */
import { useState } from "react";
import "./styles.css";

// Validation helper functions
const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
const validatePhone = (phone) => /^\d{10}$/.test(phone);

const AccessibleForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
    hobbies: [],
    country: "",
    comments: "",
    agree: false,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked, options } = e.target;

    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "select-multiple") {
      const selectedOptions = Array.from(options)
        .filter((opt) => opt.selected)
        .map((opt) => opt.value);
      setFormData({ ...formData, [name]: selectedOptions });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!validateEmail(formData.email))
      newErrors.email = "Invalid email address";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!formData.phone) newErrors.phone = "Phone is required";
    else if (!validatePhone(formData.phone))
      newErrors.phone = "Invalid phone number";
    if (!formData.gender) newErrors.gender = "Please select your gender";
    if (!formData.country) newErrors.country = "Country is required";
    if (!formData.agree)
      newErrors.agree = "You must agree to terms and conditions";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (validateForm()) {
      console.log("Form Data:", formData);
      alert("Form submitted successfully!");
      // Reset form if needed
      // setFormData(initialState);
    }
  };

  return (
    <form
      className="af-container"
      onSubmit={handleSubmit}
      aria-describedby="form-errors"
    >
      <h2 className="af-title">Registration Form</h2>

      {/* Name */}
      <div className="af-group">
        <label className="af-label" htmlFor="name">
          Name *
        </label>
        <input
          className={`af-input ${errors.name ? "af-error-input" : ""}`}
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : null}
        />
        {errors.name && (
          <span className="af-error" id="name-error">
            {errors.name}
          </span>
        )}
      </div>

      {/* Email */}
      <div className="af-group">
        <label className="af-label" htmlFor="email">
          Email *
        </label>
        <input
          className={`af-input ${errors.email ? "af-error-input" : ""}`}
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : null}
        />
        {errors.email && (
          <span className="af-error" id="email-error">
            {errors.email}
          </span>
        )}
      </div>

      {/* Password */}
      <div className="af-group">
        <label className="af-label" htmlFor="password">
          Password *
        </label>
        <input
          className={`af-input ${errors.password ? "af-error-input" : ""}`}
          id="password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : null}
        />
        {errors.password && (
          <span className="af-error" id="password-error">
            {errors.password}
          </span>
        )}
      </div>

      {/* Phone */}
      <div className="af-group">
        <label className="af-label" htmlFor="phone">
          Phone *
        </label>
        <input
          className={`af-input ${errors.phone ? "af-error-input" : ""}`}
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : null}
        />
        {errors.phone && (
          <span className="af-error" id="phone-error">
            {errors.phone}
          </span>
        )}
      </div>

      {/* Gender (Radio) */}
      <div className="af-group">
        <label className="af-label">Gender *</label>
        <div className="af-radio-group">
          {["Male", "Female", "Other"].map((gender) => (
            <label key={gender} className="af-radio-label">
              <input
                type="radio"
                name="gender"
                value={gender}
                checked={formData.gender === gender}
                onChange={handleChange}
              />
              {gender}
            </label>
          ))}
        </div>
        {errors.gender && <span className="af-error">{errors.gender}</span>}
      </div>

      {/* Hobbies (Checkbox Multiple) */}
      <div className="af-group">
        <label className="af-label">Hobbies</label>
        <div className="af-checkbox-group">
          {["Reading", "Traveling", "Sports", "Music"].map((hobby) => (
            <label key={hobby} className="af-checkbox-label">
              <input
                type="checkbox"
                name="hobbies"
                value={hobby}
                checked={formData.hobbies.includes(hobby)}
                onChange={(e) => {
                  const { checked, value } = e.target;
                  setFormData((prev) => {
                    const hobbies = [...prev.hobbies];
                    if (checked) hobbies.push(value);
                    else hobbies.splice(hobbies.indexOf(value), 1);
                    return { ...prev, hobbies };
                  });
                }}
              />
              {hobby}
            </label>
          ))}
        </div>
      </div>

      {/* Country (Single select) */}
      <div className="af-group">
        <label className="af-label" htmlFor="country">
          Country *
        </label>
        <select
          id="country"
          name="country"
          className={`af-input ${errors.country ? "af-error-input" : ""}`}
          value={formData.country}
          onChange={handleChange}
          aria-invalid={!!errors.country}
        >
          <option value="">Select Country</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
        </select>
        {errors.country && <span className="af-error">{errors.country}</span>}
      </div>

      {/* Comments (Textarea) */}
      <div className="af-group">
        <label className="af-label" htmlFor="comments">
          Comments
        </label>
        <textarea
          id="comments"
          name="comments"
          className="af-input"
          value={formData.comments}
          onChange={handleChange}
        ></textarea>
      </div>

      {/* Agree Checkbox */}
      <div className="af-group">
        <label className="af-checkbox-label">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            className="af-terms-input"
          />{" "}
          I agree to the terms *
        </label>
        {errors.agree && <span className="af-error">{errors.agree}</span>}
      </div>

      <button className="af-btn" type="submit">
        Submit
      </button>

      {submitted && Object.keys(errors).length === 0 && (
        <p className="af-success">Form submitted successfully!</p>
      )}
    </form>
  );
};

export default AccessibleForm;
