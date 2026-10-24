import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { registerUser } from "../../services/UsersService";

const inputClasses =
  "mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-[#B0C4DE] focus:bg-white focus:ring-4 focus:ring-[#B0C4DE]/20";

const actionButtonClassName =
  "w-full rounded-xl py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] transition-transform active:scale-[0.98]";

const SignUpPage = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [contactNumber, setContactNumber] = useState("");
  const type = "Customer";

  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    const errors = {};

    if (!name.trim() || name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      errors.email = "Invalid email format";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    } else if (!/[A-Z]/.test(password)) {
      errors.password = "Must include 1 uppercase letter";
    } else if (!/[0-9]/.test(password)) {
      errors.password = "Must include 1 number";
    }

    if (!contactNumber.trim()) {
      errors.contactNumber = "Contact number is required";
    } else if (!/^\d+$/.test(contactNumber)) {
      errors.contactNumber = "Contact number must contain numbers only";
    } else if (contactNumber.length < 10) {
      errors.contactNumber = "Contact number is too short";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!validate()) {
      return;
    }

    try {
      await registerUser({
        name,
        contact_number: contactNumber,
        email,
        password,
        role: "Customer",
      });

      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/auth/signin");
      }, 2000);
    } catch (err) {
      console.error("Signup error:", err);

      setError(
        err.response?.data?.message ||
          "Signup failed. Please try again."
      );
    }
  };

  return (
    <>
      <header>
        <h1 className="text-2xl font-black tracking-tight text-zinc-900 sm:text-4xl">
          Join BulldogEx Shop Today!
        </h1>

        <p className="mt-3 text-sm leading-6 text-zinc-500">
          Create an account to get started.
        </p>
      </header>

      {error && (
        <div className="mt-4 rounded-lg bg-red-100 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {success && (
        <div className="mt-4 rounded-lg bg-green-100 px-4 py-3 text-sm text-green-600">
          {success}
        </div>
      )}

      <form
        className="mt-10 space-y-5"
        onSubmit={handleSubmit}
      >
        {/* Name */}
        <div>
          <label
            htmlFor="signup-name"
            className="text-xs font-bold uppercase tracking-wider text-zinc-700"
          >
            Name
          </label>

          <input
            id="signup-name"
            type="text"
            placeholder="Enter your name"
            autoComplete="name"
            className={inputClasses}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {fieldErrors.name && (
            <p className="mt-1 text-xs text-red-500">
              {fieldErrors.name}
            </p>
          )}
        </div>

        {/* Contact Number */}
        <div>
          <label
            htmlFor="signup-contact"
            className="text-xs font-bold uppercase tracking-wider text-zinc-700"
          >
            Contact Number
          </label>

          <input
            id="signup-contact"
            type="tel"
            placeholder="Enter your contact number"
            autoComplete="tel"
            className={inputClasses}
            value={contactNumber}
            maxLength={11}
            onChange={(e) => setContactNumber(e.target.value)}
          />

          {fieldErrors.contactNumber && (
            <p className="mt-1 text-xs text-red-500">
              {fieldErrors.contactNumber}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label
            htmlFor="signup-email"
            className="text-xs font-bold uppercase tracking-wider text-zinc-700"
          >
            Email Address
          </label>

          <input
            id="signup-email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            className={inputClasses}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-500">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="signup-password"
            className="text-xs font-bold uppercase tracking-wider text-zinc-700"
          >
            Password
          </label>

          <div className="relative mt-2">
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="new-password"
              className={`${inputClasses} pr-12`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400 hover:text-zinc-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.98 8.5C2.9 10 2.25 12 2.25 12s3.5 6 9.75 6c1.65 0 3.1-.4 4.35-1.02M6.1 6.1C7.7 5.08 9.65 4.5 12 4.5c6.25 0 9.75 7.5 9.75 7.5s-.92 1.97-2.7 3.63M9.88 9.88a3 3 0 1 0 4.24 4.24M3 3l18 18"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 12s3.5-6 9.75-6 9.75 6 9.75 6-3.5 6-9.75 6-9.75-6-9.75-6Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
              )}
            </button>
          </div>

          {fieldErrors.password && (
            <p className="mt-1 text-xs text-red-500">
              {fieldErrors.password}
            </p>
          )}

          <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
            Must include at least 8 characters with at least one
            uppercase letter and one number.
          </p>
        </div>

        {/* Create Account */}
        <Button
          type="submit"
          variant="primary"
          className={`${actionButtonClassName} mt-2 bg-zinc-900 text-white shadow-lg shadow-zinc-200 hover:bg-zinc-800`}
        >
          Create Account
        </Button>

        {/* Divider */}
        <div className="relative py-4">
          <div
            className="absolute inset-0 flex items-center"
            aria-hidden="true"
          >
            <div className="w-full border-t border-zinc-200"></div>
          </div>

          <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
            <span className="bg-white px-4 text-zinc-400">
              Or sign up with
            </span>
          </div>
        </div>

        {/* Social Buttons */}
        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            type="button"
            variant="secondary"
            className={`${actionButtonClassName} border-zinc-200 bg-white text-zinc-700 shadow-sm hover:bg-zinc-50`}
          >
            Google
          </Button>

          <Button
            type="button"
            variant="secondary"
            className={`${actionButtonClassName} border-zinc-200 bg-white text-zinc-700 shadow-sm hover:bg-zinc-50`}
          >
            Apple
          </Button>
        </div>
      </form>

      {/* Login Link */}
      <div className="mt-10 border-t border-zinc-100 pt-8 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link
          to="/auth/signin"
          className="font-bold text-zinc-900 underline-offset-4 transition hover:underline"
        >
          Log In
        </Link>
      </div>
    </>
  );
};

export default SignUpPage;