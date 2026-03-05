import React from "react";

/**
 * Reusable form input with label, used across LoginPage and SignupPage.
 * Supports password toggle, leading icon slot, and error display.
 */
const FormInput = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  rightElement = null, // e.g. eye toggle button
  id,
}) => (
  <div>
    <label
      htmlFor={id}
      className="block text-sm font-bold text-slate-700 mb-2"
    >
      {label}
    </label>
    <div className="relative">
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-[#5048e5] outline-none transition-all"
      />
      {rightElement && (
        <div className="absolute right-4 top-3.5">{rightElement}</div>
      )}
    </div>
  </div>
);

export default FormInput;
