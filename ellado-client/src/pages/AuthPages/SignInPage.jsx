import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { loginUser } from "../../services/UsersService";

const inputClasses =
  "mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-[#B0C4DE] focus:bg-white focus:ring-4 focus:ring-[#B0C4DE]/20";

const actionButtonClassName =
  "w-full rounded-xl py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] transition-transform active:scale-[0.98]";

const SignInPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Email validation
    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Password validation
    if (!password) {
      setError("Password is required.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    try {
      setLoading(true);

      const { data } = await loginUser({
        email: email.trim(),
        password,
      });

      console.log("Login successful:", data);

      // save user info
      localStorage.setItem("token", data.token);
      localStorage.setItem("firstName", data.firstName);
      localStorage.setItem("type", data.type);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/");
    } catch (err) {
      console.error("Login failed:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header>
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl">
          Welcome!
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-500">
          Enter your details to continue.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mt-10 space-y-5">
        
        {/* Email */}
        <div>
          <label
            htmlFor="signin-email"
            className="text-xs font-bold uppercase tracking-wider text-zinc-700"
          >
            Email Address
          </label>
          <input
            id="signin-email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
          />
        </div>

        {/* Password Field */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="signin-password"
              className="text-xs font-bold uppercase tracking-wider text-zinc-700"
            >
              Password
            </label>
            <a
              href="#"
              className="text-xs font-medium text-[#7A8DA3] transition hover:text-zinc-900"
            >
              Forgot password?
            </a>
          </div>
          
          <div className="relative">
            <input
              id="signin-password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClasses} pr-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400 hover:text-zinc-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                // Eye Off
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
                // Eye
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
        </div>

        {/* Error Message */}
        {error && (
          <div className="rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600">
            {error}
          </div>
        )}


        {/* SIGN IN BUTTON */}
        <Button
          type="submit"
          variant="primary"
          disabled={loading}
          className={`${actionButtonClassName} mt-2 !bg-zinc-900 !text-white hover:!bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {loading ? "Signing In..." : "Sign In"}
        </Button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-zinc-200"></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
            <span className="bg-white px-4 text-zinc-400">
              Or continue with
            </span>
          </div>
        </div>

        {/* Social Buttons */}
        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            variant="secondary"
            className={`${actionButtonClassName} border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 shadow-sm`}
          >
            Google
          </Button>
          <Button
            variant="secondary"
            className={`${actionButtonClassName} border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 shadow-sm`}
          >
            Apple
          </Button>
        </div>
      </form>

      <div className="mt-10 border-t border-zinc-100 pt-8 text-center text-sm text-zinc-500">
        New to BulldogEx Shop?{" "}
        <Link
          to="/auth/signup"
          className="font-bold text-zinc-900 underline-offset-4 transition hover:underline"
        >
          Create an account
        </Link>
      </div>
    </>
  );
};

export default SignInPage;