import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import logo from "../assets/logo.png";
import { supabase } from "../lib/supabase.js";

export default function Login({ mode = "employee" }) {
  const isAdmin = mode === "admin";
  const { session, profile, signIn } = useAuth();
  const [code, setCode] = useState("");
  const [info, setInfo] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  if (session && profile) return <Navigate to="/" replace />;

  const forgot = async () => {
    setErr("");
    setInfo("");
    if (!code.includes("@"))
      return setErr(
        "Type your admin email above first, then tap Forgot password.",
      );
    const { error } = await supabase.auth.resetPasswordForEmail(code.trim(), {
      redirectTo: window.location.origin,
    });
    if (error) setErr(error.message);
    else
      setInfo(
        "If this email is registered, a reset link was sent. Check inbox and spam.",
      );
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      await signIn(code, pw, mode);
    } catch (x) {
      setErr(x.message);
    } finally {
      setBusy(false);
    }
  };

  const input =
    "w-full rounded-xl border border-[#b8923f]/30 bg-[#0b1220] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#f0d58a] focus:ring-4 focus:ring-[#b8923f]/20";
  const label =
    "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#d4b26a]";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b1220] via-[#1a1030] to-[#3b0d1a] p-5">
      <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#b8923f]/20 blur-3xl" />
      <div className="absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-rose-900/40 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="rounded-3xl bg-gradient-to-br from-[#f0d58a] via-[#b8923f] to-[#f0d58a] p-[1.5px] shadow-2xl shadow-black/60">
          <form
            onSubmit={submit}
            className="rounded-[22px] bg-[#0f1729]/95 px-7 py-9"
          >
            <div className="mx-auto mb-5 w-fit rounded-2xl bg-white p-2.5 shadow-lg">
              <img src={logo} alt="" className="h-14 object-contain" />
            </div>

            <div className="mb-6 text-center">
              <div className="text-2xl">👑</div>
              <h1 className="mt-1 text-2xl font-extrabold tracking-wide text-[#f0d58a]">
                K S ENTERPRISES
              </h1>
              <div className="mx-auto mt-2 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#b8923f]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-300">
                  {isAdmin ? "Administrator" : "Employee"} Portal
                </span>
                <span className="h-px w-10 bg-[#b8923f]" />
              </div>
            </div>

            <label className={label}>
              {isAdmin ? "Admin Email" : "Employee ID"}
            </label>
            <input
              className={input + " mb-5"}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={isAdmin ? "you@gmail.com" : "KS01/2025-26"}
              autoCapitalize={isAdmin ? "none" : "characters"}
              type={isAdmin ? "email" : "text"}
              required
            />

            <label className={label}>Password</label>
            <div className="relative mb-5">
              <input
                className={input + " pr-16"}
                type={show ? "text" : "password"}
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#d4b26a]"
              >
                {show ? "HIDE" : "SHOW"}
              </button>
            </div>

            {err && (
              <div className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                {err}
              </div>
            )}

            <button
              disabled={busy}
              className="gold-btn w-full rounded-xl py-3.5 font-extrabold tracking-wide text-[#0b1220] shadow-lg shadow-[#b8923f]/30 transition hover:brightness-110 disabled:opacity-60"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>

            {info && (
              <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                {info}
              </div>
            )}

            {isAdmin ? (
              <button
                type="button"
                onClick={forgot}
                className="mt-6 block w-full text-center text-xs font-semibold text-[#d4b26a]"
              >
                Forgot password? Send reset link to my email
              </button>
            ) : (
              <p className="mt-6 text-center text-xs text-slate-400">
                Forgot password? Ask the admin to reset it.
              </p>
            )}

            <div className="mt-6 border-t border-[#b8923f]/20 pt-4 text-center text-sm">
              {isAdmin ? (
                <Link to="/login" className="font-semibold text-[#f0d58a]">
                  ← Employee login
                </Link>
              ) : (
                <Link
                  to="/admin-login"
                  className="font-semibold text-slate-400 hover:text-[#f0d58a]"
                >
                  Admin login →
                </Link>
              )}
            </div>
          </form>
        </div>
        <p className="mt-5 text-center text-xs text-slate-500">
          © K S Enterprises, Nanjangud
        </p>
      </div>
    </div>
  );
}
