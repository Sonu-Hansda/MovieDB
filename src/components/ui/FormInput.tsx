import React, { type ChangeEvent } from "react";

interface FormInputProps {
  id: string;
  name: string;
  type: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  error?: string;
  required?: boolean;
  min?: string;
  max?: string;
  step?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  id,
  name,
  type,
  label,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  min,
  max,
  step,
}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-white mb-2 font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        className={`w-full p-4 text-base bg-gray-900 text-white border rounded-lg focus:outline-none focus:ring-2 transition-all placeholder:text-gray-500 ${
          error 
            ? "border-red-500 focus:ring-red-500" 
            : "border-gray-700 focus:border-red-700 focus:ring-red-700"
        }`}
      />
      {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}
    </div>
  );
};

export default FormInput;