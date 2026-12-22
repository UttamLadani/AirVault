
import { useState } from "react";
import { Wind } from "lucide-react";

import Input from "../components/common/Input";
import Button from "../components/common/Button";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must contain at least 8 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setMessage(
        "Form validation successful. Backend authentication is not connected."
      );
    }
  };

  return (
    <main className="flex-1 bg-slate-50 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">

        {/* Brand Icon */}
        <div className="flex justify-center mb-5">
          <div className="bg-blue-700 text-white p-3 rounded-xl">
            <Wind size={32} />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-slate-900 text-center">
          Trade Login
        </h1>

        <p className="text-sm text-slate-500 text-center mt-2 mb-8">
          Welcome to the AirVault Trade Portal.
        </p>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >

          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
            required
          />

          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete="current-password"
            required
          />

          <Button
            label="Sign In"
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
          />

          {message && (
            <p
              role="status"
              className="bg-blue-50 text-blue-800 rounded-lg p-3 text-sm"
            >
              {message}
            </p>
          )}

        </form>

        <p className="mt-6 text-xs text-center text-slate-500">
          Exclusively for licensed Australian tradespeople.
        </p>

      </div>

    </main>
  );
};

export default LoginPage;
