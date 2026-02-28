import React, { type ChangeEvent } from "react";

interface FormTextareaProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  rows?: number;
  error?: string;
  required?: boolean;
}

const FormTextarea: React.FC<FormTextareaProps> = ({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  error,
  required = false,
}) => {
  return (
    <div className="lg:col-span-2">
      <label htmlFor={id} className="block text-white mb-2 font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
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

export default FormTextarea;