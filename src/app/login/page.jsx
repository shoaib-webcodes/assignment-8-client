"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";
import toast from "react-hot-toast";

const LoginPage = () => {
  
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Google Sign-In — better-auth redirects the browser to Google's consent
  // screen, then back to callbackURL with a session cookie set.
  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setErrorMessage("");

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        // Carries a one-time flag so the layout can toast after the redirect
        // back from Google (the login page is unmounted by then).
        callbackURL: "/?auth=google-success",
      });

      if (error) {
        setErrorMessage(error.message);
        setGoogleLoading(false);
      }
      // On success the redirect plugin navigates away from this page.
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      setErrorMessage("Google sign-in failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrorMessage("");

    const form = e.target;

    const email = form.email.value;
    const password = form.password.value;

    try {
      const { data, error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      console.log("Login Successful:", data);

      toast.success("Logged in successfully! Welcome back.");

      // Redirect to Home Page
      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Login Error:", error);
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl md:grid-cols-2">
        {/* Left Side */}
        <div className="hidden flex-col justify-center bg-gradient-to-br from-indigo-600 to-purple-700 p-12 md:flex">
          <span className="mb-6 text-sm font-semibold uppercase tracking-widest text-indigo-200">
            CrowdFund
          </span>

          <h1 className="text-4xl font-extrabold leading-tight text-white">
            Welcome Back!
          </h1>

          <p className="mt-6 leading-8 text-indigo-100">
            Login to your account and pick up where you left off. Back the
            campaigns you love and manage your own events.
          </p>

          <div className="mt-12 rounded-2xl border border-white/20 bg-white/10 p-6">
            <p className="text-lg font-semibold text-white">
              Learning Today, Building Tomorrow.
            </p>

            <p className="mt-2 text-sm text-indigo-200">
              Crowdfunding &amp; Events Platform
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="p-6 sm:p-10 md:p-12">
          <div className="mb-8">
            <Link
              href="/"
              className="text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
            >
              ← Back to Home
            </Link>

            <h2 className="mt-6 text-3xl font-bold text-white">Welcome Back</h2>

            <p className="mt-2 text-sm text-slate-400">
              Enter your credentials to access your account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 pr-20 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {errorMessage}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login to Account →"}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-700" />
            </div>

            <div className="relative flex justify-center text-xs">
              <span className="bg-slate-900 px-3 text-slate-400">
                or continue with
              </span>
            </div>
          </div>

          {/* Google Sign-In Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={googleLoading || loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-white px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>

            {googleLoading
              ? "Redirecting to Google..."
              : "Sign in with Google"}
          </button>

          {/* Signup Link */}
          <p className="mt-8 text-center text-sm text-slate-400">
            Don&apo;t have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-indigo-400 transition hover:text-indigo-300"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;
