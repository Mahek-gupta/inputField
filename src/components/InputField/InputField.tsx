// import React from "react";

// interface InputFieldProps {
//   label: string;
//   placeholder?: string;
// }

// const InputField: React.FC<InputFieldProps> = ({ label, placeholder }) => {
//   return (
//     <div>
//       <label>{label}</label>
//       <input placeholder={placeholder} />
//     </div>
//   );
// };

// export default InputField;
// import React from "react";

// type InputFieldProps = {
//   label: string;
//   placeholder?: string;
// };

// const InputField: React.FC<InputFieldProps> = ({ label, placeholder }) => {
//   return (
//     <div className="flex flex-col gap-1">
//       <label className="text-sm font-medium text-gray-700">{label}</label>
//       <input
//         type="text"
//         placeholder={placeholder}
//         className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//       />
//     </div>
//   );
// };

// export default InputField;

import React, { useState } from "react";

interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: string; // for password toggle
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  type = "text",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const sizeClasses =
    size === "sm"
      ? "p-2 text-sm"
      : size === "lg"
      ? "p-4 text-lg"
      : "p-3 text-base";

  const variantClasses =
    variant === "filled"
      ? "bg-gray-200 border-none"
      : variant === "ghost"
      ? "bg-transparent border-b"
      : "border";

  return (
    <div className="flex flex-col w-full gap-1">
      {label && <label className="text-gray-700 dark:text-gray-200">{label}</label>}
      <div className="relative">
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          type={type === "password" && showPassword ? "text" : type}
          className={`w-full rounded-md ${sizeClasses} ${variantClasses} ${
            invalid ? "border-red-500" : "border-gray-300"
          } focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50`}
        />
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2 text-sm text-gray-500"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {helperText && !errorMessage && (
        <p className="text-xs text-gray-500">{helperText}</p>
      )}
      {errorMessage && <p className="text-xs text-red-500">{errorMessage}</p>}
    </div>
  );
};
