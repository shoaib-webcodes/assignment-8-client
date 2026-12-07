"use client";

import React, { useState } from "react";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";

const categories = [
  "Technology",
  "Arts",
  "Community",
  "Education",
  "Sports",
  "Other",
];

const CreateEventPage = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const eventData = Object.fromEntries(formData.entries());

    // Demo only — events are not persisted yet.
    console.log("New event (demo):", eventData);

    await new Promise((resolve) => setTimeout(resolve, 600));

    toast.success("Event created! (demo — no backend yet)");
    form.reset();
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <Toaster position="top-right" />

      <div className="mx-auto max-w-3xl px-6 py-16">
        <Link
          href="/"
          className="text-sm font-medium text-indigo-600 transition hover:text-indigo-500"
        >
          ← Back to Home
        </Link>

        <div className="mt-6 mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Create Event
          </h1>

          <p className="mt-2 text-slate-600">
            Tell the world about your campaign. Set a funding goal, pick a date,
            and publish it to your community.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Demo UI — submitted events are not saved yet. Backend wiring comes in
          a follow-up pass.
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Event Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="e.g. City Hackathon 2026"
              required
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Category + Goal */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Category
              </label>

              <select
                name="category"
                required
                defaultValue=""
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="" disabled>
                  Select a category
                </option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Funding Goal ($)
              </label>

              <input
                type="number"
                name="goal"
                min="1"
                placeholder="10000"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Description
            </label>

            <textarea
              name="description"
              rows={5}
              placeholder="What is this event about? Why should people back it?"
              required
              className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Date + Image */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Event Date
              </label>

              <input
                type="date"
                name="date"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Cover Image URL
              </label>

              <input
                type="url"
                name="image"
                placeholder="https://example.com/image.jpg"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Event..." : "Create Event →"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default CreateEventPage;
