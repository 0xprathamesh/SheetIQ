"use client";
import { signIn } from "next-auth/react";
import { useMemo, useState, useCallback } from "react";
import Image from "next/image";
import { Eye, EyeOff, Loader2, Mail, Lock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

interface FormErrors {
  email?: string;
  password?: string;
  terms?: string;
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const { status } = useSession();
  if (status === "authenticated") {
    redirect("/dashboard");
  }
  const validation = useMemo(() => {
    const errors: FormErrors = {};

    if (touched.email && email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errors.email = "Please enter a valid email address";
      }
    }

    if (touched.password && password) {
      if (password.length < 6) {
        errors.password = "Password must be at least 6 characters";
      }
    }

    if (touched.terms && !acceptedTerms) {
      errors.terms = "You must accept the terms and conditions";
    }

    return {
      errors,
      isValid:
        Object.keys(errors).length === 0 && email && password && acceptedTerms,
      canSubmit:
        email.length > 3 && password.length >= 6 && acceptedTerms && !loading,
    };
  }, [email, password, acceptedTerms, loading, touched]);

 
  const handleEmailChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value);
      setError(null);
      if (formErrors.email) {
        setFormErrors((prev) => ({ ...prev, email: undefined }));
      }
    },
    [formErrors.email]
  );

  const handlePasswordChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setPassword(e.target.value);
      setError(null);
      if (formErrors.password) {
        setFormErrors((prev) => ({ ...prev, password: undefined }));
      }
    },
    [formErrors.password]
  );

  const handleBlur = useCallback(
    (field: string) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setFormErrors(validation.errors);
    },
    [validation.errors]
  );

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  const handleTermsChange = useCallback(
    (checked: boolean) => {
      setAcceptedTerms(checked);
      setTouched((prev) => ({ ...prev, terms: true }));
      if (formErrors.terms) {
        setFormErrors((prev) => ({ ...prev, terms: undefined }));
      }
    },
    [formErrors.terms]
  );

  const handleSocialSignIn = useCallback(async (provider: string) => {
    setSocialLoading(provider);
    setError(null);

    try {
      await signIn(provider, { callbackUrl: "/" });
    } catch (err) {
      console.error(err);
      setError(`Failed to sign in with ${provider}`);
    } finally {
      setSocialLoading(null);
    }
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

   
    setTouched({ email: true, password: true, terms: true });
    setFormErrors(validation.errors);

    if (!validation.isValid) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: email.trim().toLowerCase(),
        password,
      });

      if (res?.error) {
        setError("Invalid email or password. Please try again.");
      } else if (res?.ok) {
        window.location.href = "/";
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center   dark:from-slate-900 dark:to-slate-800 px-4 py-8">
      <div className="w-full max-w-md">
     


        <div className="bg-white dark:bg-slate-800 shadow-xl rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8">
          <div className="text-center mb-8 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Welcome !
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Get Started with your account
            </p>
          </div>
  
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-center gap-3">
              <AlertCircle className="size-4 text-red-600 dark:text-red-400 flex-shrink-0" />
              <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
            </div>
          )}

  
          <div className="space-y-3 mb-6">
            <Button
              type="button"
              variant="outline"
              className="w-full h-12 text-sm font-medium transition-all duration-200 hover:shadow-md cursor-pointer"
              onClick={() => handleSocialSignIn("google")}
              disabled={!!socialLoading}
            >
              {socialLoading === "google" ? (
                <Loader2 className="size-4 animate-spin mr-2" />
              ) : (
                <Image
                  src="/assets/google.png"
                  alt="Google"
                  width={18}
                  height={18}
                  className="mr-3"
                />
              )}
              Continue with Google
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full h-12 text-sm font-medium transition-all duration-200 hover:shadow-md cursor-pointer"
              onClick={() => handleSocialSignIn("apple")}
              disabled={!!socialLoading}
            >
              {socialLoading === "apple" ? (
                <Loader2 className="size-4 animate-spin mr-2" />
              ) : (
                <Image
                  src="/assets/apple_icon.png"
                  alt="Apple"
                  width={18}
                  height={18}
                  className="mr-3"
                />
              )}
              Continue with Apple
            </Button>
          </div>


          <div className="relative flex items-center gap-4 py-4">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-3">
              or continue with email
            </span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
          </div>


          <form onSubmit={onSubmit} className="space-y-5">
      
            <div className="space-y-2">
              <label
                className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                htmlFor="email"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  id="email"
                  className={`w-full h-12 pl-10 pr-4 rounded-lg border text-sm transition-all duration-200 bg-white dark:bg-slate-900 
                    ${
                      validation.errors.email
                        ? "border-red-300 dark:border-red-700 focus:ring-red-500/20"
                        : "border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400"
                    } 
                    focus:outline-none focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20`}
                  placeholder="Enter your email"
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  onBlur={() => handleBlur("email")}
                  required
                  autoComplete="email"
                />
              </div>
              {validation.errors.email && (
                <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                  <AlertCircle className="size-3" />
                  {validation.errors.email}
                </p>
              )}
            </div>

       
            <div className="space-y-2">
              <label
                className="text-sm font-medium text-slate-700 dark:text-slate-300  mb-1"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  id="password"
                  className={`w-full h-12 pl-10 pr-12 rounded-lg border text-sm transition-all duration-200 bg-white dark:bg-slate-900
                    ${
                      validation.errors.password
                        ? "border-red-300 dark:border-red-700 focus:ring-red-500/20"
                        : "border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400"
                    } 
                    focus:outline-none focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20`}
                  placeholder="Enter your password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={handlePasswordChange}
                  onBlur={() => handleBlur("password")}
                  required
                  minLength={6}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors duration-200"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              {validation.errors.password && (
                <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                  <AlertCircle className="size-3" />
                  {validation.errors.password}
                </p>
              )}
            </div>

          
            <div className="space-y-2">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex-shrink-0 mt-0.5">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => handleTermsChange(e.target.checked)}
                    onBlur={() => handleBlur("terms")}
                    className="sr-only peer"
                    required
                  />
                  <div
                    className={`w-4 h-4 rounded border-2 transition-all duration-200 flex items-center justify-center
                    ${
                      acceptedTerms
                        ? "bg-blue-600 border-blue-600 dark:bg-blue-500 dark:border-blue-500"
                        : validation.errors.terms
                        ? "border-red-400 dark:border-red-500"
                        : "border-slate-300 dark:border-slate-600 group-hover:border-slate-400"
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
                <span className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  I agree to the{" "}
                  <a
                    href="/terms"
                    className="text-blue-400 dark:text-blue-400 hover:underline font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="/privacy"
                    className="text-blue-400 dark:text-blue-400 hover:underline font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Privacy Policy
                  </a>
                </span>
              </label>
              {validation.errors.terms && (
                <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1 ml-7">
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
                  Signing in...
                </>
              ) : (
                "Sign in to your account"
              )}
            </Button>
          </form>


          <div className="mt-6 text-center space-y-4">
            <a
              href="/forgot-password"
              className="text-sm text-blue-400 dark:text-blue-400 hover:underline font-medium"
            >
              Forgot your password?
            </a>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              Don&apos;t have an account?{" "}
              <a
                href="/signup"
                className="text-blue-400 dark:text-blue-400 hover:underline font-medium"
              >
                Sign up here
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
