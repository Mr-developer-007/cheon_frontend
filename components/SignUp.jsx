"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { GoogleLogin } from "@react-oauth/google";
import {
  IoArrowBackOutline,
  IoCloseOutline,
  IoEyeOffOutline,
  IoEyeOutline,
  IoLockClosedOutline,
  IoMailOutline,
} from "react-icons/io5";
import { toast } from "react-toastify";
import { base_url } from "./utlis";
import { toggle } from "./Store/LoginPopup";
import { useDispatch } from "react-redux";

const OTP_LENGTH = 5;
const RESEND_TIME = 60;

const AuthPopup = () => {
  const router = useRouter();

  const [authMode, setAuthMode] = useState("login");
  const [signupStep, setSignupStep] = useState("details");
const dispatch =useDispatch()
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [otp, setOtp] = useState(
    Array(OTP_LENGTH).fill("")
  );

  const [loading, setLoading] = useState("");
  const [showLoginPassword, setShowLoginPassword] =
    useState(false);
  const [showSignupPassword, setShowSignupPassword] =
    useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);

  const otpRefs = useRef([]);

  const isOtpStep =
    authMode === "signup" && signupStep === "otp";



  useEffect(() => {
    if (resendSeconds <= 0) return;

    const timer = setInterval(() => {
      setResendSeconds((prev) =>
        prev > 0 ? prev - 1 : 0
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [resendSeconds]);

  const getResponseData = async (response) => {
    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Something went wrong"
      );
    }

    return data;
  };

  const completeAuthentication = (data) => {
    toast.success(
      data.message || "Authentication successful"
    );

   
    window.location.reload();
  };

  const switchAuthMode = (mode) => {
    if (loading) return;

    setAuthMode(mode);
    setSignupStep("details");
    setOtp(Array(OTP_LENGTH).fill(""));
    setResendSeconds(0);
  };

  const handleLoginInput = (event) => {
    const { name, value } = event.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignupInput = (event) => {
    const { name, value } = event.target;

    setSignupData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    const email = loginData.email
      .trim()
      .toLowerCase();

    if (!email) {
      toast.error("Email address is required");
      return;
    }

    if (!loginData.password) {
      toast.error("Password is required");
      return;
    }

    try {
      setLoading("login");

      const response = await fetch(
        `${base_url}/user/auth/login`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password: loginData.password,
          }),
        }
      );

      const data = await getResponseData(response);
      completeAuthentication(data);
    } catch (error) {
      console.error("Login error:", error);

      toast.error(
        error.message || "Unable to login"
      );
    } finally {
      setLoading("");
    }
  };

  const validateSignupData = () => {
    const email = signupData.email
      .trim()
      .toLowerCase();

    if (!email) {
      toast.error("Email address is required");
      return false;
    }

    if (!signupData.password) {
      toast.error("Password is required");
      return false;
    }

    if (
      signupData.password.length < 6 ||
      signupData.password.length > 20
    ) {
      toast.error(
        "Password must be between 6 and 20 characters"
      );
      return false;
    }

    if (
      signupData.password !==
      signupData.confirmPassword
    ) {
      toast.error("Passwords do not match");
      return false;
    }

    return true;
  };

  const handleSendOtp = async (
    event,
    isResend = false
  ) => {
    event?.preventDefault();

    if (!validateSignupData()) return;

    const email = signupData.email
      .trim()
      .toLowerCase();

    try {
      setLoading(isResend ? "resend" : "send-otp");

      const response = await fetch(
        `${base_url}/user/auth/sendotp`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
          }),
        }
      );

      const data = await getResponseData(response);

      setSignupData((prev) => ({
        ...prev,
        email: data.email || email,
      }));

      setOtp(Array(OTP_LENGTH).fill(""));
      setSignupStep("otp");
      setResendSeconds(RESEND_TIME);

      toast.success(
        data.message || "OTP sent successfully"
      );

      setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 100);
    } catch (error) {
      console.error("Send OTP error:", error);

      toast.error(
        error.message || "Unable to send OTP"
      );
    } finally {
      setLoading("");
    }
  };

  const handleOtpChange = (event, index) => {
    const value = event.target.value.replace(
      /\D/g,
      ""
    );

    const updatedOtp = [...otp];

    if (!value) {
      updatedOtp[index] = "";
      setOtp(updatedOtp);
      return;
    }

    updatedOtp[index] = value.slice(-1);
    setOtp(updatedOtp);

    if (index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (event, index) => {
    if (
      event.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      otpRefs.current[index - 1]?.focus();
    }

    if (
      event.key === "ArrowLeft" &&
      index > 0
    ) {
      otpRefs.current[index - 1]?.focus();
    }

    if (
      event.key === "ArrowRight" &&
      index < OTP_LENGTH - 1
    ) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (event) => {
    event.preventDefault();

    const pastedOtp = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pastedOtp) return;

    const updatedOtp = Array(
      OTP_LENGTH
    ).fill("");

    pastedOtp.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);

    const focusIndex = Math.min(
      pastedOtp.length,
      OTP_LENGTH - 1
    );

    otpRefs.current[focusIndex]?.focus();
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();

    const finalOtp = otp.join("");

    if (finalOtp.length !== OTP_LENGTH) {
      toast.error(
        "Please enter the complete 5-digit OTP"
      );
      return;
    }

    try {
      setLoading("verify");

      const response = await fetch(
        `${base_url}/user/auth/verifyotp`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: signupData.email,
            password: signupData.password,
            otp: finalOtp,
          }),
        }
      );

      const data = await getResponseData(response);
      completeAuthentication(data);
    } catch (error) {
      console.error(
        "OTP verification error:",
        error
      );

      toast.error(
        error.message || "OTP verification failed"
      );
    } finally {
      setLoading("");
    }
  };

  const handleGoogleSuccess = async (
    credentialResponse
  ) => {
    if (!credentialResponse?.credential) {
      toast.error(
        "Google authentication token was not received"
      );
      return;
    }

    try {
      setLoading("google");

      const response = await fetch(
        `${base_url}/user/auth/google`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token: credentialResponse.credential,
          }),
        }
      );

      const data = await getResponseData(response);
      completeAuthentication(data);
    } catch (error) {
      console.error("Google login error:", error);

      toast.error(
        error.message || "Google login failed"
      );
    } finally {
      setLoading("");
    }
  };

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      dispatch(toggle(false));
    }
  };

  return (
    <div
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-[99] flex min-h-screen w-full items-center justify-center overflow-y-auto bg-black/75 px-4 py-8 backdrop-blur-md"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Authentication"
        className="relative w-full max-w-[460px] overflow-hidden rounded-[28px] border border-white/10 bg-[#0d0d0d] text-white shadow-[0_30px_100px_rgba(0,0,0,0.65)]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.07),transparent_30%)]" />

        <button
          type="button"
          onClick={()=>dispatch(toggle(false))}
          aria-label="Close authentication popup"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white/60 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
        >
          <IoCloseOutline />
        </button>

        <div className="relative z-10 p-6 sm:p-8">
          <div className="mb-7 text-center">
            <h1 className="text-3xl font-semibold tracking-[0.32em] text-[#d4af37]">
              CHEON
            </h1>

            <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-white/40">
              Tradition Reimagined for Today
            </p>
          </div>

          {isOtpStep ? (
            <OtpVerification
              email={signupData.email}
              otp={otp}
              otpRefs={otpRefs}
              loading={loading}
              resendSeconds={resendSeconds}
              onOtpChange={handleOtpChange}
              onOtpKeyDown={handleOtpKeyDown}
              onOtpPaste={handleOtpPaste}
              onVerify={handleVerifyOtp}
              onResend={(event) =>
                handleSendOtp(event, true)
              }
              onBack={() => {
                setSignupStep("details");
                setOtp(
                  Array(OTP_LENGTH).fill("")
                );
              }}
            />
          ) : (
            <>
              <div className="mb-7 grid grid-cols-2 rounded-xl border border-white/10 bg-white/[0.03] p-1">
                <button
                  type="button"
                  onClick={() =>
                    switchAuthMode("login")
                  }
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    authMode === "login"
                      ? "bg-[#d4af37] text-black shadow-lg"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  Login
                </button>

                <button
                  type="button"
                  onClick={() =>
                    switchAuthMode("signup")
                  }
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    authMode === "signup"
                      ? "bg-[#d4af37] text-black shadow-lg"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {authMode === "login" ? (
                <LoginForm
                  loginData={loginData}
                  loading={loading}
                  showPassword={showLoginPassword}
                  onInputChange={handleLoginInput}
                  onTogglePassword={() =>
                    setShowLoginPassword(
                      (prev) => !prev
                    )
                  }
                  onSubmit={handleLogin}
                />
              ) : (
                <SignupForm
                  signupData={signupData}
                  loading={loading}
                  showPassword={showSignupPassword}
                  showConfirmPassword={
                    showConfirmPassword
                  }
                  onInputChange={handleSignupInput}
                  onTogglePassword={() =>
                    setShowSignupPassword(
                      (prev) => !prev
                    )
                  }
                  onToggleConfirmPassword={() =>
                    setShowConfirmPassword(
                      (prev) => !prev
                    )
                  }
                  onSubmit={handleSendOtp}
                />
              )}

              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-white/10" />

                <span className="text-xs uppercase tracking-widest text-white/30">
                  or continue with
                </span>

                <div className="h-px flex-1 bg-white/10" />
              </div>

              <div
                className={`flex min-h-[44px] justify-center ${
                  loading === "google"
                    ? "pointer-events-none opacity-50"
                    : ""
                }`}
              >
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() =>
                    toast.error(
                      "Google login failed"
                    )
                  }
                  theme="filled_black"
                  size="large"
                  shape="pill"
                  text={
                    authMode === "login"
                      ? "signin_with"
                      : "signup_with"
                  }
                />
              </div>

              <p className="mt-6 text-center text-xs leading-5 text-white/30">
                By continuing, you agree to Cheon&apos;s
                Terms of Service and Privacy Policy.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const LoginForm = ({
  loginData,
  loading,
  showPassword,
  onInputChange,
  onTogglePassword,
  onSubmit,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4"
    >
      <div>
        <h2 className="text-2xl font-semibold">
          Welcome back
        </h2>

        <p className="mt-1 text-sm text-white/45">
          Login to continue shopping with Cheon.
        </p>
      </div>

      <AuthInput
        label="Email address"
        type="email"
        name="email"
        value={loginData.email}
        placeholder="you@example.com"
        autoComplete="email"
        icon={<IoMailOutline />}
        onChange={onInputChange}
      />

      <AuthInput
        label="Password"
        type={showPassword ? "text" : "password"}
        name="password"
        value={loginData.password}
        placeholder="Enter your password"
        autoComplete="current-password"
        icon={<IoLockClosedOutline />}
        onChange={onInputChange}
        rightElement={
          <PasswordButton
            showPassword={showPassword}
            onClick={onTogglePassword}
          />
        }
      />

      <button
        type="submit"
        disabled={Boolean(loading)}
        className="mt-2 flex w-full items-center justify-center rounded-xl bg-[#d4af37] px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-[#e4c45a] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading === "login"
          ? "Logging in..."
          : "Login to account"}
      </button>
    </form>
  );
};

const SignupForm = ({
  signupData,
  loading,
  showPassword,
  showConfirmPassword,
  onInputChange,
  onTogglePassword,
  onToggleConfirmPassword,
  onSubmit,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4"
    >
      <div>
        <h2 className="text-2xl font-semibold">
          Create an account
        </h2>

        <p className="mt-1 text-sm text-white/45">
          Join Cheon and discover modern Indian
          tradition.
        </p>
      </div>

      <AuthInput
        label="Email address"
        type="email"
        name="email"
        value={signupData.email}
        placeholder="you@example.com"
        autoComplete="email"
        icon={<IoMailOutline />}
        onChange={onInputChange}
      />

      <AuthInput
        label="Password"
        type={showPassword ? "text" : "password"}
        name="password"
        value={signupData.password}
        placeholder="6 to 20 characters"
        autoComplete="new-password"
        icon={<IoLockClosedOutline />}
        onChange={onInputChange}
        rightElement={
          <PasswordButton
            showPassword={showPassword}
            onClick={onTogglePassword}
          />
        }
      />

      <AuthInput
        label="Confirm password"
        type={
          showConfirmPassword ? "text" : "password"
        }
        name="confirmPassword"
        value={signupData.confirmPassword}
        placeholder="Enter password again"
        autoComplete="new-password"
        icon={<IoLockClosedOutline />}
        onChange={onInputChange}
        rightElement={
          <PasswordButton
            showPassword={showConfirmPassword}
            onClick={onToggleConfirmPassword}
          />
        }
      />

      <button
        type="submit"
        disabled={Boolean(loading)}
        className="mt-2 flex w-full items-center justify-center rounded-xl bg-[#d4af37] px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-[#e4c45a] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading === "send-otp"
          ? "Sending verification code..."
          : "Create account"}
      </button>
    </form>
  );
};

const OtpVerification = ({
  email,
  otp,
  otpRefs,
  loading,
  resendSeconds,
  onOtpChange,
  onOtpKeyDown,
  onOtpPaste,
  onVerify,
  onResend,
  onBack,
}) => {
  return (
    <form onSubmit={onVerify}>
      <button
        type="button"
        onClick={onBack}
        disabled={Boolean(loading)}
        className="mb-5 flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
      >
        <IoArrowBackOutline />
        Change email
      </button>

      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 text-2xl text-[#d4af37]">
          <IoMailOutline />
        </div>

        <h2 className="mt-5 text-2xl font-semibold">
          Verify your email
        </h2>

        <p className="mt-2 text-sm leading-6 text-white/45">
          We sent a 5-digit verification code to
          <span className="block font-medium text-white/80">
            {email}
          </span>
        </p>
      </div>

      <div
        onPaste={onOtpPaste}
        className="mt-7 flex justify-center gap-2 sm:gap-3"
      >
        {Array.from({
          length: OTP_LENGTH,
        }).map((_, index) => (
          <input
            key={index}
            ref={(element) => {
              otpRefs.current[index] = element;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={
              index === 0 ? "one-time-code" : "off"
            }
            maxLength={1}
            value={otp[index]}
            onChange={(event) =>
              onOtpChange(event, index)
            }
            onKeyDown={(event) =>
              onOtpKeyDown(event, index)
            }
            aria-label={`OTP digit ${index + 1}`}
            className="h-14 w-12 rounded-xl border border-white/10 bg-white/[0.04] text-center text-2xl font-bold text-[#d4af37] outline-none transition focus:border-[#d4af37] focus:bg-[#d4af37]/10 sm:h-16 sm:w-14"
          />
        ))}
      </div>

      <button
        type="submit"
        disabled={Boolean(loading)}
        className="mt-7 flex w-full items-center justify-center rounded-xl bg-[#d4af37] px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-[#e4c45a] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading === "verify"
          ? "Verifying account..."
          : "Verify and create account"}
      </button>

      <div className="mt-5 text-center text-sm text-white/40">
        Didn&apos;t receive the code?{" "}
        <button
          type="button"
          onClick={onResend}
          disabled={
            resendSeconds > 0 || Boolean(loading)
          }
          className="font-medium text-[#d4af37] transition hover:text-[#e4c45a] disabled:cursor-not-allowed disabled:text-white/25"
        >
          {loading === "resend"
            ? "Sending..."
            : resendSeconds > 0
              ? `Resend in ${resendSeconds}s`
              : "Resend OTP"}
        </button>
      </div>
    </form>
  );
};

const AuthInput = ({
  label,
  icon,
  rightElement,
  ...inputProps
}) => {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-white/65">
        {label}
      </span>

      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-white/35">
          {icon}
        </span>

        <input
          {...inputProps}
          required
          className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#d4af37]/80 focus:bg-white/[0.06]"
        />

        {rightElement}
      </div>
    </label>
  );
};

const PasswordButton = ({
  showPassword,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        showPassword
          ? "Hide password"
          : "Show password"
      }
      className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-white/35 transition hover:text-white"
    >
      {showPassword ? (
        <IoEyeOffOutline />
      ) : (
        <IoEyeOutline />
      )}
    </button>
  );
};

export default AuthPopup;