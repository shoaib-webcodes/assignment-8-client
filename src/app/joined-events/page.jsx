"use client";

import React, { useState } from "react";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";

const initialJoinedEvents = [
  {
    id: 1,
    title: "Community Solar Garden",
    category: "Sustainability",
    joinedAt: "2026-05-14",
    raised: 18400,
    goal: 25000,
    pledge: 120,
  },
  {
    id: 2,
    title: "Indie Game Launch Party",
    category: "Gaming",
    joinedAt: "2026-05-28",
    raised: 7200,
    goal: 10000,
    pledge: 45,
  },
  {
    id: 3,
    title: "Charity Music Festival",
    category: "Community",
    joinedAt: "2026-06-02",
    raised: 22100,
    goal: 30000,
    pledge: 75,
  },
];

const JoinedEventsPage = () => {
  const [joinedEvents, setJoinedEvents] = useState(initialJoinedEvents);

  const handleLeave = (event) => {
    setJoinedEvents((current) =>
      current.filter((item) => item.id !== event.id),
    );
    toast.success(`You left "${event.title}" (demo)`);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <Toaster position="top-right" />

      <div className="mx-auto max-w-5xl px-6 py-16">
        <Link
          href="/"
          className="text-sm font-medium text-indigo-600 transition hover:text-indigo-500"
        >
          ← Back to Home
        </Link>

        <div className="mt-6 mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Joined Events
          </h1>

          <p className="mt-2 text-slate-600">
            Campaigns you&rsquo;ve backed. Track their progress and manage your
            pledges — this page is private to your account.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Demo UI — sample joined events shown. Real pledge data arrives with
          the backend pass.
        </div>

        {joinedEvents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-16 text-center">
            <h2 className="text-xl font-bold text-slate-800">
              You haven&rsquo;t backed any events yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Explore upcoming events and support one you believe in.
            </p>

            <Link
              href="/#upcoming-events"
              className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500"
            >
              Explore Events →
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {joinedEvents.map((event) => {
              const percent = Math.min(
                100,
                Math.round((event.raised / event.goal) * 100),
              );

              return (
                <div
                  key={event.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                      {event.category}
                    </span>

                    <span className="text-xs font-semibold text-slate-500">
                      Joined {event.joinedAt}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-slate-900">
                    {event.title}
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Your pledge:{" "}
                    <span className="font-semibold text-slate-700">
                      ${event.pledge}
                    </span>
                  </p>

                  <div className="mt-4">
                    <div className="mb-2 flex items-baseline justify-between text-sm">
                      <span className="font-semibold text-slate-800">
                        ${event.raised.toLocaleString()}
                      </span>

                      <span className="text-slate-400">
                        of ${event.goal.toLocaleString()}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                      {percent}% funded
                    </p>
                  </div>

                  <div className="mt-auto border-t border-slate-100 pt-4">
                    <button
                      onClick={() => handleLeave(event)}
                      className="w-full rounded-lg border border-red-200 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      Leave Event
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default JoinedEventsPage;
