"use client";
import { useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
}

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const router = useRouter();

  const validation = useMemo(() => {
    const errors: FormErrors = {};

    if (touched.name && !formData.name.trim()) {
      errors.name = "Name is required";
    }

    if (touched.email && formData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        errors.email = "Please enter a valid email address";
      }
    }

    if (touched.password && formData.password) {
      if (formData.password.length < 6) {
        errors.password = "Password must be at least 6 characters";
      }
    }

    if (touched.confirmPassword && formData.confirmPassword) {
      if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
      }
    }

    if (touched.terms && !acceptedTerms) {
      errors.terms = "You must accept the terms and conditions";
    }

    return {
      errors,
      isValid:
        Object.keys(errors).length === 0 &&
        formData.name.trim() &&
        formData.email &&
        formData.password.length >= 6 &&
        formData.password === formData.confirmPassword &&
        acceptedTerms,
      canSubmit:
        formData.name.trim() &&
        formData.email &&
        formData.password.length >= 6 &&
        formData.password === formData.confirmPassword &&
        acceptedTerms &&
        !loading,
    };
  }, [formData, acceptedTerms, loading, touched]);

  const handleInputChange = useCallback((field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError(null);
  }, []);

  const handleBlur = useCallback((field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
      terms: true,
    });
    // setFormErrors(validation.errors); // This line was removed as per the edit hint

    if (!validation.isValid) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
          planId: "free", // Default to free plan
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      setSuccess(true);
      // Redirect to login after successful registration
      setTimeout(() => {
        router.push("/login?message=Registration successful! Please sign in.");
      }, 2000);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md text-center">
          <div className="bg-white shadow-xl rounded-2xl border border-slate-200 p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Registration Successful!
            </h2>
            <p className="text-slate-600 mb-6">
              Your account has been created successfully.
            </p>
            <div className="animate-pulse text-sm text-slate-500">
              Redirecting to login...
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-xl rounded-2xl border border-slate-200 p-6 sm:p-8">
          <div className="text-center mb-8 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Create Account
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Join thousands of users who save hours every month
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-center gap-3">
              <AlertCircle className="size-4 text-red-600 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label
                className="text-sm font-medium text-slate-700 mb-1"
                htmlFor="name"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  id="name"
                  className={`w-full h-12 pl-10 pr-4 rounded-lg border text-sm transition-all duration-200
                    ${
                      validation.errors.name
                        ? "border-red-300 focus:ring-red-500/20"
                        : "border-slate-300 focus:border-blue-500"
                    } 
                    focus:outline-none focus:ring-4 focus:ring-blue-500/20`}
                  placeholder="Enter your full name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  required
                  autoComplete="name"
                />
              </div>
              {validation.errors.name && (
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="size-3" />
                  {validation.errors.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                className="text-sm font-medium text-slate-700 mb-1"
                htmlFor="email"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  id="email"
                  className={`w-full h-12 pl-10 pr-4 rounded-lg border text-sm transition-all duration-200
                    ${
                      validation.errors.email
                        ? "border-red-300 focus:ring-red-500/20"
                        : "border-slate-300 focus:border-blue-500"
                    } 
                    focus:outline-none focus:ring-4 focus:ring-blue-500/20`}
                  placeholder="Enter your email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  required
                  autoComplete="email"
                />
              </div>
              {validation.errors.email && (
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="size-3" />
                  {validation.errors.email}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                className="text-sm font-medium text-slate-700 mb-1"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  id="password"
                  className={`w-full h-12 pl-10 pr-12 rounded-lg border text-sm transition-all duration-200
                    ${
                      validation.errors.password
                        ? "border-red-300 focus:ring-red-500/20"
                        : "border-slate-300 focus:border-blue-500"
                    } 
                    focus:outline-none focus:ring-4 focus:ring-blue-500/20`}
                  placeholder="Create a password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  onBlur={() => handleBlur("password")}
                  required
                  minLength={6}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors duration-200"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              {validation.errors.password && (
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="size-3" />
                  {validation.errors.password}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                className="text-sm font-medium text-slate-700 mb-1"
                htmlFor="confirmPassword"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  id="confirmPassword"
                  className={`w-full h-12 pl-10 pr-12 rounded-lg border text-sm transition-all duration-200
                    ${
                      validation.errors.confirmPassword
                        ? "border-red-300 focus:ring-red-500/20"
                        : "border-slate-300 focus:border-blue-500"
                    } 
                    focus:outline-none focus:ring-4 focus:ring-blue-500/20`}
                  placeholder="Confirm your password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    handleInputChange("confirmPassword", e.target.value)
                  }
                  onBlur={() => handleBlur("confirmPassword")}
                  required
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors duration-200"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              {validation.errors.confirmPassword && (
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="size-3" />
                  {validation.errors.confirmPassword}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex-shrink-0 mt-0.5">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    onBlur={() => handleBlur("terms")}
                    className="sr-only peer"
                    required
                  />
                  <div
                    className={`w-4 h-4 rounded border-2 transition-all duration-200 flex items-center justify-center
                    ${
                      acceptedTerms
                        ? "bg-blue-600 border-blue-600"
                        : validation.errors.terms
                        ? "border-red-400"
                        : "border-slate-300 group-hover:border-slate-400"
                    }`}
                  >
                    {acceptedTerms && (
                      <svg
                        className="w-2.5 h-2.5 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-slate-600 leading-relaxed">
                  I agree to the{" "}
                  <a
                    href="/terms"
                    className="text-blue-400 hover:underline font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="/privacy"
                    className="text-blue-400 hover:underline font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Privacy Policy
                  </a>
                </span>
              </label>
              {validation.errors.terms && (
                <p className="text-xs text-red-600 flex items-center gap-1 ml-7">
                  <AlertCircle className="size-3" />
                  {validation.errors.terms}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-sm font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100"
              disabled={!validation.canSubmit}
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" />
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <div className="text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-blue-400 hover:underline font-medium"
              >
                Sign in here
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
