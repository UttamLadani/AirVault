
import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Input = ({
  label,
  type = "text",
  name,
  id,
  placeholder,
  value,
  onChange,
  required = false,
  disabled = false,
  error = "",
  className = "",
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  const inputType =
    isPassword && showPassword ? "text" : type;

  return (
    <div className={`w-full ${className}`}>

      {/* Input Label */}
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-slate-700 mb-2"
        >
          {label}

          {required && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
      )}

      {/* Input Field */}
      <div className="relative">

        <input
          {...props}
          id={inputId}
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${inputId}-error` : undefined
          }
          className={`
            w-full rounded-lg border bg-white px-4 py-3
            text-sm text-slate-900
            placeholder:text-slate-400
            outline-none transition
            focus:ring-2
            disabled:bg-slate-100
            disabled:cursor-not-allowed
            ${
              error
                ? "border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:border-blue-600 focus:ring-blue-200"
            }
            ${isPassword ? "pr-12" : ""}
          `}
        />

        {/* Password Visibility */}
        {isPassword && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setShowPassword(!showPassword)}
            aria-label={
              showPassword ? "Hide password" : "Show password"
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-700 disabled:opacity-50"
          >
            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>
        )}

      </div>

      {/* Validation Error */}
      {error && (
        <p
          id={`${inputId}-error`}
          className="mt-1.5 text-sm text-red-600"
        >
          {error}
        </p>
      )}

    </div>
  );
};

export default Input;
