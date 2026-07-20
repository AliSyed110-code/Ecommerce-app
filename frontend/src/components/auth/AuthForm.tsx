/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useNavigate } from "react-router";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaApple,
} from "react-icons/fa6";
import api from "../../api/axios";
import { showToast } from "../../lib/toast";

export type AuthMode = "login" | "signup";

type AuthFormProps = {
  mode: AuthMode;
  onModeChange?: (mode: AuthMode) => void;
  onAuthenticated?: () => void;
};

export default function AuthForm({
  mode,
  onModeChange,
  onAuthenticated,
}: AuthFormProps) {
  const navigate = useNavigate();
  const isLogin = mode === "login";

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState<{ text: string; type: "error" | "success" } | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const switchMode = (target: AuthMode) => {
    setMsg(null);
    if (onModeChange) onModeChange(target);
    else navigate(target === "login" ? "/login" : "/signup");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    try {
      if (isLogin) {
        const res = await api.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("refreshToken", res.data.refreshToken);
        localStorage.setItem("userId", res.data.user.id);
        localStorage.setItem("role", res.data.user.role);
        window.dispatchEvent(new Event("cartUpdated"));
        showToast("Welcome back to Velora!", "success");
        if (onAuthenticated) onAuthenticated();
        else navigate("/");
      } else {
        await api.post("/auth/signup", form);
        showToast("Account created successfully!", "success");
        setForm({ name: "", email: "", password: "" });
        if (onModeChange) {
          onModeChange("login");
          setMsg({ text: "Account created! Please sign in.", type: "success" });
        } else {
          navigate("/login");
        }
      }
    } catch (error: any) {
      const text =
        error?.response?.data?.message ||
        (isLogin ? "Invalid email or password" : "Could not create account");
      setMsg({ text, type: "error" });
      showToast(text, "error");
    } finally {
      setLoading(false);
    }
  };

  const fieldWrap =
    "relative flex items-center rounded-xl border border-slate-200 bg-white transition-colors focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/25 dark:border-slate-700 dark:bg-slate-900";
  const fieldInput =
    "h-12 w-full bg-transparent pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100";
  const fieldIcon = "pointer-events-none absolute left-4 h-4 w-4 text-slate-400";
  const labelCls =
    "mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200";

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        {isLogin ? "Welcome back" : "Create your account"}
      </h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {isLogin
          ? "Sign in to continue to your Velora account."
          : "Join Velora and start shopping in minutes."}
      </p>

      {msg && (
        <div
          className={`mt-5 rounded-xl px-4 py-3 text-sm font-medium ${
            msg.type === "error"
              ? "bg-rose-50 text-rose-600 dark:bg-rose-500/10"
              : "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10"
          }`}
        >
          {msg.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {!isLogin && (
          <div>
            <label htmlFor="name" className={labelCls}>
              Full name
            </label>
            <div className={fieldWrap}>
              <FaUser className={fieldIcon} />
              <input
                id="name"
                name="name"
                placeholder="Jane Doe"
                value={form.name}
                onChange={handleChange}
                className={fieldInput}
                required
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="email" className={labelCls}>
            Email
          </label>
          <div className={fieldWrap}>
            <FaEnvelope className={fieldIcon} />
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              className={fieldInput}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className={labelCls}>
            Password
          </label>
          <div className={fieldWrap}>
            <FaLock className={fieldIcon} />
            <input
              id="password"
              type={showPwd ? "text" : "password"}
              name="password"
              placeholder={isLogin ? "Enter your password" : "Create a password"}
              value={form.password}
              onChange={handleChange}
              className={fieldInput}
              required
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              aria-label={showPwd ? "Hide password" : "Show password"}
              className="absolute right-3 grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showPwd ? (
                <FaEyeSlash className="h-4 w-4" />
              ) : (
                <FaEye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {isLogin ? (
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 accent-primary-600"
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={() => showToast("Password reset coming soon", "info")}
              className="font-semibold text-primary-600 hover:underline"
            >
              Forgot password?
            </button>
          </div>
        ) : (
          <label className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
            <input
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-primary-600"
            />
            I agree to Velora's Terms of Service and Privacy Policy.
          </label>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : isLogin ? (
            "Sign In"
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        OR
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: FaGoogle, label: "Google" },
          { icon: FaApple, label: "Apple" },
        ].map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => showToast(`${s.label} sign-in coming soon`, "info")}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-slate-200 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            <s.icon className="h-4 w-4" /> {s.label}
          </button>
        ))}
      </div>

      <p className="mt-7 text-center text-sm text-slate-500 dark:text-slate-400">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <button
          type="button"
          onClick={() => switchMode(isLogin ? "signup" : "login")}
          className="font-bold text-primary-600 hover:underline"
        >
          {isLogin ? "Sign up" : "Sign in"}
        </button>
      </p>
    </div>
  );
}
