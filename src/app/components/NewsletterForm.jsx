"use client";

import React from "react";

// Design-only newsletter form — no backend is wired up yet. Submitting is a
// no-op so the page never reloads; swap handleSubmit for a real API call when
// the backend lands.
const NewsletterForm = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>

      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        className="w-full rounded-xl border border-white/30 bg-white px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-white/60"
      />

      <button
        type="submit"
        className="mt-3 w-full rounded-xl bg-slate-950 px-6 py-3.5 font-semibold text-white transition hover:bg-slate-800"
      >
        Subscribe →
      </button>

      <p className="mt-4 text-center text-xs leading-relaxed text-indigo-100/80">
        One email a month. No spam — unsubscribe anytime.
      </p>
    </form>
  );
};

export default NewsletterForm;
