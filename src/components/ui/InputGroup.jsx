import React from "react";

const InputGroup = ({
  label,
  icon,
  placeholder,
  type = "text",
  isTextArea = false,
  className = "",
}) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    <label className="text-sm font-bold text-slate-700 ml-1">{label}</label>
    <div className="relative group">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#5850EC] transition-colors">
          {icon}
        </div>
      )}
      {isTextArea ? (
        <textarea
          placeholder={placeholder}
          rows="4"
          className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-50 focus:border-[#5850EC] transition-all resize-none font-medium text-slate-700"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className={`w-full ${icon ? "pl-12" : "px-4"} py-3.5 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-50 focus:border-[#5850EC] transition-all font-medium text-slate-700`}
        />
      )}
    </div>
  </div>
);

export default InputGroup;
