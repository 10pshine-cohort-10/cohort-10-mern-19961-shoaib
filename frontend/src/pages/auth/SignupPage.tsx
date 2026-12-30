import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  NotebookPen,
  UserRound,
} from "lucide-react";
import { registerUser } from "../../services/auth.service";
import axios from "axios";

const SignupPage = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        name,
        email,
        password,
      });

      navigate("/login");
    } catch (error) {
      if (axios.isAxiosError<{ message: string }>(error)) {
        setError(
          error.response?.data?.message ||
            "Something went wrong. Please try again.",
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      {/* Brand section */}
      <section className="hidden lg:flex flex-col justify-between bg-[#263B35] p-12 text-[#F7F7F3]">
        <Link to="/login" className="flex items-center gap-3">
          <NotebookPen size={25} strokeWidth={1.7} />
          <span className="text-xl font-semibold tracking-tight">Notely</span>
        </Link>

        <div className="max-w-md">
          <p className="mb-5 text-sm uppercase tracking-[0.2em] text-[#B9C9BE]">
            Make room for your ideas
          </p>
          <h1 className="text-5xl font-medium leading-[1.15] tracking-tight">
            A fresh start
            <br />
            for your thoughts.
          </h1>
          <p className="mt-6 max-w-sm text-base leading-7 text-[#C5D0C8]">
            Create your account and keep your ideas, notes and important details
            organised.
          </p>
        </div>

        <p className="text-sm text-[#B9C9BE]">
          A simple space to think clearly.
        </p>
      </section>

      {/* Signup form */}
      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <Link to="/login" className="mb-12 flex items-center gap-2 lg:hidden">
            <NotebookPen size={23} />
            <span className="text-lg font-semibold">Notely</span>
          </Link>

          <div className="mb-8">
            <p className="mb-3 text-sm font-medium text-[#547263]">
              GET STARTED
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Create your account
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#777E78]">
              Enter your details to get started with Notely.
            </p>
          </div>

          {error && (
            <p role="alert" className="mb-4 text-sm text-red-600">
              {error}
            </p>
          )}

          <form className="space-y-5" onSubmit={handleSignup}>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Full name
              </label>
              <div className="relative">
                <UserRound
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A918B]"
                />
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                  className="w-full rounded-lg border border-[#DADDD7] bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#547263] focus:ring-2 focus:ring-[#547263]/15"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                placeholder="you@example.com"
                required
                className="w-full rounded-lg border border-[#DADDD7] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#547263] focus:ring-2 focus:ring-[#547263]/15"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium"
              >
                Password
              </label>
              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A918B]"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  required
                  className="w-full rounded-lg border border-[#DADDD7] bg-white py-3 pl-11 pr-12 text-sm outline-none transition focus:border-[#547263] focus:ring-2 focus:ring-[#547263]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777E78] hover:text-[#263B35]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium"
              >
                Confirm password
              </label>
              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A918B]"
                />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  required
                  className="w-full rounded-lg border border-[#DADDD7] bg-white py-3 pl-11 pr-12 text-sm outline-none transition focus:border-[#547263] focus:ring-2 focus:ring-[#547263]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777E78] hover:text-[#263B35]"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#263B35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#344D43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35]"
            >
              {loading ? "Creating account..." : "Create account"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-[#777E78]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#365C49] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default SignupPage;
