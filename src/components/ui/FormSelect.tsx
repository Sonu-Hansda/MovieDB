import React, { type ChangeEvent } from "react";

interface Option {
  value: string;
  label: string;
}

interface FormSelectProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: Option[];
  error?: string;
  required?: boolean;
}

const FormSelect: React.FC<FormSelectProps> = ({
  id,
  name,
  label,
  value,
  onChange,
  options,
  error,
  required = false,
}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-white mb-2 font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full p-4 text-base bg-gray-900 text-white border rounded-lg focus:outline-none focus:ring-2 transition-all ${
          error 
            ? "border-red-500 focus:ring-red-500" 
            : "border-gray-700 focus:border-red-700 focus:ring-red-700"
        }`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}
    </div>
  );
};

export default FormSelect;