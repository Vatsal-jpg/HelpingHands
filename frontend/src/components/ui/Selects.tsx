// src/components/ui/Select.tsx
import React from "react";

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  options: Option[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  isMulti?: boolean;
  className?: string;
  disabled?: boolean;
}

const Select: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  isMulti = false,
  className = "",
  disabled = false,
}) => {
  // Handler for multi-select (checkboxes)
  const handleMultiChange = (optionValue: string) => {
    if (!isMulti) return;
    const currentValues = Array.isArray(value) ? value : [];
    if (currentValues.includes(optionValue)) {
      onChange(currentValues.filter((val) => val !== optionValue));
    } else {
      onChange([...currentValues, optionValue]);
    }
  };

  // Handler for single-select (dropdown)
  const handleSingleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (isMulti) return;
    onChange(e.target.value);
  };

  return (
    <>
      {isMulti ? (
        <div
          className={`w-full border rounded-md p-2 bg-white focus-within:ring-2 focus-within:ring-green-600 max-h-24 overflow-y-auto ${disabled ? "bg-gray-100 opacity-50" : ""} ${className}`}
        >
          {options.map((option) => (
            <div key={option.value} className="flex items-center space-x-2 py-1">
              <input
                type="checkbox"
                id={`option-${option.value}`}
                checked={Array.isArray(value) && value.includes(option.value)}
                onChange={() => handleMultiChange(option.value)}
                disabled={disabled}
                className="h-4 w-4 text-green-600 focus:ring-green-600 border-gray-300 rounded"
              />
              <label
                htmlFor={`option-${option.value}`}
                className="text-sm text-gray-700 cursor-pointer"
              >
                {option.label}
              </label>
            </div>
          ))}
        </div>
      ) : (
        <select
          value={typeof value === "string" ? value : ""}
          onChange={handleSingleChange}
          disabled={disabled}
          className={`w-full border rounded-md p-2 h-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-600 ${disabled ? "bg-gray-100" : "bg-white"} ${className}`}
        >
          <option value="" disabled>
            Select an option
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </>
  );
};

export default Select;