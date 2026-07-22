"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Phone,
  User,
  X,
} from "lucide-react";

type Step = "mobile" | "login" | "register";

interface LoginModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

interface ApiResponse {
  success: boolean;
  message?: string;
  exists?: boolean;
}

export default function LoginModal({
  onClose,
  onSuccess,
}: LoginModalProps) {
  const [step, setStep] = useState<Step>("mobile");

  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    mobile: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const updateField = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "mobile"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setError("");
  };

  const checkMobile = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/check-mobile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile: formData.mobile,
        }),
      });

      const data: ApiResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to check mobile number"
        );
      }

      setStep(data.exists ? "login" : "register");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const submitAuthentication = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    if (step === "register") {
      if (formData.firstName.trim().length < 2) {
        setError("Enter your first name");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        setError("Enter a valid email address");
        return;
      }
    }

    setLoading(true);
    setError("");

    try {
      const endpoint =
        step === "register"
          ? "/api/auth/register"
          : "/api/auth/login";

      const payload =
        step === "register"
          ? {
            firstName: formData.firstName,
            email: formData.email,
            mobile: formData.mobile,
            password: formData.password,
          }
          : {
            mobile: formData.mobile,
            password: formData.password,
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data: ApiResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
          (step === "register"
            ? "Registration failed"
            : "Login failed")
        );
      }

      window.dispatchEvent(new Event("auth-changed"));
      onSuccess?.();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    setStep("mobile");
    setError("");
    setShowPassword(false);

    setFormData((previous) => ({
      ...previous,
      firstName: "",
      email: "",
      password: "",
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/10 bg-[#0b1329] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="absolute right-4 top-4 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
          aria-label="Close login modal"
        >
          <X size={20} />
        </button>

        {step !== "mobile" && (
          <button
            type="button"
            onClick={goBack}
            disabled={loading}
            className="absolute left-4 top-4 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
            aria-label="Change mobile number"
          >
            <ArrowLeft size={20} />
          </button>
        )}

        <div className="mb-7 mt-5 text-center">
          <h2
            id="auth-modal-title"
            className="mb-2 text-2xl font-bold text-white"
          >
            {step === "mobile" && "Continue to Campus"}
            {step === "login" && "Welcome Back"}
            {step === "register" && "Create Account"}
          </h2>

          <p className="text-sm text-white/60">
            {step === "mobile" &&
              "Enter your mobile number to continue"}

            {step === "login" &&
              `Enter the password for +91 ${formData.mobile}`}

            {step === "register" &&
              "This mobile number is new. Create your account."}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        {step === "mobile" ? (
          <form onSubmit={checkMobile} className="space-y-5">
            <div>
              <label
                htmlFor="mobile"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Mobile number
              </label>

              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50"
                  size={17}
                />

                <span className="absolute left-10 top-1/2 -translate-y-1/2 border-r border-white/10 pr-3 text-sm text-white/60">
                  +91
                </span>

                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={formData.mobile}
                  onChange={updateField}
                  disabled={loading}
                  required
                  maxLength={10}
                  placeholder="9876543210"
                  className="w-full rounded-xl border border-white/10 bg-[#040814] py-3.5 pl-24 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#E6B964]"
                />
              </div>
            </div>

            <SubmitButton
              loading={loading}
              label="Continue"
            />
          </form>
        ) : (
          <form
            onSubmit={submitAuthentication}
            className="space-y-4"
          >
            {step === "register" && (
              <>
                <InputField
                  id="firstName"
                  name="firstName"
                  type="text"
                  label="First name"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={updateField}
                  icon={<User size={17} />}
                  autoComplete="given-name"
                  disabled={loading}
                />

                <InputField
                  id="email"
                  name="email"
                  type="email"
                  label="Email address"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={updateField}
                  icon={<Mail size={17} />}
                  autoComplete="email"
                  disabled={loading}
                />
              </>
            )}

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50"
                  size={17}
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={updateField}
                  disabled={loading}
                  required
                  minLength={8}
                  autoComplete={
                    step === "register"
                      ? "new-password"
                      : "current-password"
                  }
                  placeholder={
                    step === "register"
                      ? "Minimum 8 characters"
                      : "Enter your password"
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#040814] py-3.5 pl-10 pr-12 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#E6B964]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-white/50 transition hover:text-white"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <SubmitButton
              loading={loading}
              label={
                step === "register"
                  ? "Create Account"
                  : "Login"
              }
            />

            <button
              type="button"
              onClick={goBack}
              disabled={loading}
              className="w-full text-center text-xs text-white/60 transition hover:text-[#E6B964]"
            >
              Use another mobile number
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface InputFieldProps {
  id: string;
  name: string;
  type: string;
  label: string;
  placeholder: string;
  value: string;
  icon: React.ReactNode;
  autoComplete: string;
  disabled: boolean;
  onChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

function InputField({
  id,
  label,
  icon,
  ...inputProps
}: InputFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-white/80"
      >
        {label}
      </label>

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">
          {icon}
        </span>

        <input
          id={id}
          required
          className="w-full rounded-xl border border-white/10 bg-[#040814] py-3.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#E6B964]"
          {...inputProps}
        />
      </div>
    </div>
  );
}

function SubmitButton({
  loading,
  label,
}: {
  loading: boolean;
  label: string;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E6B964] py-3.5 text-sm font-bold text-black transition hover:bg-[#d4a853] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading && <Loader2 size={18} className="animate-spin" />}
      {loading ? "Please wait..." : label}
    </button>
  );
}