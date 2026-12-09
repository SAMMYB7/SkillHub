import { useEffect, useState, useCallback } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { sendOtp, verifyOtp } from "../api/userService";
import { HiMail, HiShieldCheck, HiRefresh, HiArrowLeft } from "react-icons/hi";

// Assumption: After successful verification user is redirected to login page to authenticate.
// (If you prefer auto-login + redirect to dashboard, adjust the navigate target.)

export default function VerifyEmail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0); // seconds remaining for resend

  // Simple cooldown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const isOtpValid = /^[0-9]{6}$/.test(otp);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!isOtpValid) {
      setError("Please enter a valid 6-digit code.");
      try {
        toast.error("Invalid OTP format");
      } catch {}
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await verifyOtp(email, otp);
      try {
        toast.success("Email verified! You can now sign in.");
      } catch {}
      navigate("/login", { replace: true });
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "Verification failed.";
      setError(msg);
      try {
        toast.error(msg);
      } catch {}
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = useCallback(async () => {
    if (cooldown > 0 || !email) return;
    setResending(true);
    setError("");
    try {
      await sendOtp(email);
      try {
        toast.success("OTP sent to your email.");
      } catch {}
      setCooldown(30); // 30s cooldown
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "Failed to resend OTP.";
      setError(msg);
      try {
        toast.error(msg);
      } catch {}
    } finally {
      setResending(false);
    }
  }, [email, cooldown]);

  useEffect(() => {
    // Auto-resend on first mount if no OTP has been explicitly triggered and we have email
    // You can remove this if backend already sends OTP after registration.
    // We'll keep it passive; only trigger if needed.
  }, []);

  if (!email) {
    return (
      <motion.div className="min-h-screen flex items-center justify-center bg-linear-to-br from-zinc-100 via-white to-zinc-200 px-4">
        <div className="max-w-md w-full text-center bg-white/95 backdrop-blur-xl rounded-lg p-8 shadow-xl border border-zinc-300">
          <p className="text-zinc-700 mb-4">
            Missing email address. Please register again.
          </p>
          <Link
            to="/register"
            className="text-zinc-900 font-medium hover:text-zinc-700"
          >
            Go to Registration
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center bg-linear-to-br from-zinc-100 via-white to-zinc-200 px-4 py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Back Button */}
        <motion.button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 mb-8 transition-colors duration-200"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <HiArrowLeft className="text-xl" />
          <span className="text-sm font-medium">Back</span>
        </motion.button>

        <motion.div className="bg-white/95 backdrop-blur-xl rounded-lg shadow-2xl border border-zinc-300 p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-b from-zinc-900/5 to-zinc-300/10 rounded-lg -z-10" />

          <div className="text-center mb-8">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-bold text-zinc-900 mb-2"
            >
              Verify Email
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-zinc-600 text-sm"
            >
              Enter the 6-digit code sent to{" "}
              <span className="font-medium text-zinc-900">{email}</span>
            </motion.p>
          </div>

          <form
            onSubmit={handleVerify}
            className="space-y-6"
            aria-busy={submitting}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <div className="relative">
                <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-xl z-10" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  pattern="[0-9]*"
                  className={`w-full pl-12 pr-4 py-3.5 bg-white border-2 rounded-md text-zinc-800 focus:outline-none transition-all duration-300 ${
                    otp && !isOtpValid
                      ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                      : "border-zinc-300 focus:border-zinc-800 focus:ring-4 focus:ring-zinc-200"
                  }`}
                  placeholder="6-digit code"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/[^0-9]/g, ""))
                  }
                  autoComplete="one-time-code"
                  disabled={submitting}
                  required
                />
              </div>
              <AnimatePresence>
                {otp && !isOtpValid && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-500 text-xs mt-1.5 ml-1"
                  >
                    Code must be exactly 6 digits.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-red-50 border border-red-200 rounded-md p-3 text-red-600 text-sm"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              type="submit"
              disabled={submitting || !isOtpValid}
              className="w-full relative bg-zinc-900 text-white font-semibold py-3.5 rounded-md shadow-lg disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
              whileHover={{ scale: submitting || !isOtpValid ? 1 : 1.02 }}
              whileTap={{ scale: submitting || !isOtpValid ? 1 : 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {submitting && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                )}
                {submitting ? "Verifying..." : "Verify Email"}
              </span>
            </motion.button>
          </form>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={handleResend}
              disabled={resending || cooldown > 0}
              className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border border-zinc-300 text-zinc-800 hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {resending ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-zinc-300 border-t-zinc-900 rounded-full"
                />
              ) : (
                <HiRefresh className="w-4 h-4" />
              )}
              {cooldown > 0 ? `Resend (${cooldown}s)` : "Resend Code"}
            </button>
            <div className="text-xs text-zinc-500 flex items-center gap-2">
              <HiShieldCheck className="text-zinc-700" /> Secure verification
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-zinc-500">
            Didn’t get the email? Check your spam folder or resend.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
