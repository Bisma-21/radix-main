"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";
import { signupUser } from "../actions/signup";

// Form state ke liye interface
interface FormData {
  name: string;
  email: string;
  password: string;
}

// Errors state ke liye interface (saari fields optional hain)
interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
}

const Signup: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  // e.target ko properly type kiya gaya hai
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Error clear karne ke liye keyof use kiya hai taaki TS error na de
    const fieldName = name as keyof FormErrors;
    if (errors[fieldName]) {
      setErrors((prevErrors) => ({ ...prevErrors, [fieldName]: "" }));
    }
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};

    // Name Validation
    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
    } else if (formData.name.length < 3) {
      tempErrors.name = "Name must be at least 3 characters long";
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    // Password Validation
    if (!formData.password) {
      tempErrors.password = "Password is required";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // e ko FormEvent type assign kiya hai
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validate()) {
      console.log("Form Submitted Successfully!", formData);
      const res = await signupUser(formData);
      console.log("res", res);
      // Yahan Node.js/Express API call aayegi
      // alert("Signup Successful! Check console for data.");

      // Form ko reset karna
      // setFormData({ name: "", email: "", password: "" });
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card animate-fade-up">
        <div className="signup-header">
          <h2>Create Account</h2>
          <p>Join TaskMan to manage your tasks efficiently.</p>
        </div>

        <form onSubmit={handleSubmit} className="signup-form">
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? "error-input" : ""}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="email">Work Email</label>
            <input
              type="text"
              id="email"
              name="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "error-input" : ""}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "error-input" : ""}
            />
            {errors.password && (
              <span className="error-text">{errors.password}</span>
            )}
          </div>

          <button type="submit" className="btn-primary-signup">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
