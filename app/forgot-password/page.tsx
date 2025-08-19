"use client";
import { useState } from "react";
import { Mail, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SHOW_EXISTENCE = process.env.NEXT_PUBLIC_SHOW_EMAIL_EXISTENCE === "true";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [emailHint, setEmailHint] = useState<string | null>(null);

  const handleCheckEmail = async () => {
    try {
      setEmailHint(null);
      if (!SHOW_EXISTENCE || !email.trim()) return;
      const res = await fetch("/api/users/exists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (res.ok && data && data.exists === false) {
        setEmailHint(
          "We couldn't find an account with this email. Make sure you used the email on your account."
        );
      }
    } catch (err) {
      // ignore hicnt errors
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Strict pre-check: ensure the account exists before sending reset
      const checkRes = await fetch("/api/users/exists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const checkData = await checkRes.json();
      if (!checkRes.ok) {
        throw new Error(checkData?.error || "Unable to verify email");
      }
      if (!checkData.exists) {
        setLoading(false);
        setError(
          "No account found with this email. Please check the email or sign up."
        );
        return;
      }

      const response = await fetch("/api/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
      } else {
        setError(data.error || "Failed to send reset email. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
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
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Check Your Email
            </h2>
            <p className="text-slate-600 mb-6">
              We&apos;ve sent a password reset link to <strong>{email}</strong>
            </p>
            <p className="text-sm text-slate-500 mb-6">
              The link will expire in 24 hours. If you don&apos;t see the email,
              check your spam folder.
            </p>
            <div className="space-y-3">
              <Link href="/login">
                <Button className="w-full">Back to Login</Button>
              </Link>
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() => {
                  setSuccess(false);
                  setEmail("");
                }}
              >
                Send Another Email
              </Button>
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
              Forgot Password?
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Enter your email address and we&apos;ll send you a link to reset
              your password.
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
                htmlFor="email"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  id="email"
                  className="w-full h-12 pl-10 pr-4 rounded-lg border border-slate-300 text-sm transition-all duration-200 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20"
                  placeholder="Enter your email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={handleCheckEmail}
                  required
                  autoComplete="email"
                />
              </div>
              {emailHint && (
                <p className="text-xs text-slate-500 mt-1">{emailHint}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-sm font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100"
              disabled={loading || !email.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" />
                  Sending Reset Link...
                </>
              ) : (
                "Send Reset Link"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <div className="text-sm text-slate-600">
              Remember your password?{" "}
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
