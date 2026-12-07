"use client";

import React, { useState } from "react";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";

const initialEvents = [
  {
    id: 1,
    title: "City Hackathon 2026",
    category: "Technology",
    status: "Active",
    raised: 12500,
    goal: 15000,
    date: "2026-07-18",
  },
  {
    id: 2,
    title: "Neighborhood Art Walk",
    category: "Arts",
    status: "Active",
    raised: 3600,
    goal: 8000,
    date: "2026-06-30",
  },
  {
    id: 3,
    title: "Winter Food Drive Gala",
    category: "Community",
    status: "Draft",
    raised: 0,
    goal: 5000,
    date: "2026-12-12",
  },
];

const statusStyles = {
  Active: "bg-emerald-100 text-emerald-700",
  Draft: "bg-slate-100 text-slate-600",
  Ended: "bg-amber-100 text-amber-700",
};

const ManageEventsPage = () => {
  const [events, setEvents] = useState(initialEvents);

  const handleDelete = (event) => {
    setEvents((current) => current.filter((item) => item.id !== event.id));
    toast.success(`"${event.title}" removed (demo)`);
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

        <div className="mt-6 mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Manage Events
            </h1>

            <p className="mt-2 text-slate-600">
              Events you own. Edit details, track funding, or remove a campaign
              you no longer want to run.
            </p>
          </div>

          <Link
            href="/create-event"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
          >
            + New Event
          </Link>
        </div>

        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Demo UI — sample events shown. Real ownership data arrives with the
          backend pass.
        </div>

        {events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-16 text-center">
            <h2 className="text-xl font-bold text-slate-800">
              No events yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Create your first campaign and it will show up here.
            </p>

            <Link
              href="/create-event"
              className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500"
            >
              Create Event →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {events.map((event) => {
              const percent = Math.min(
                100,
                Math.round((event.raised / event.goal) * 100),
              );

              return (
                <div
                  key={event.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <h2 className="text-lg font-bold text-slate-900">
                        {event.title}
                      </h2>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[event.status]}`}
                      >
                        {event.status}
                      </span>
                    </div>

                    <span className="text-sm text-slate-500">
                      {event.category} · {event.date}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="mb-2 flex items-baseline justify-between text-sm">
                      <span className="font-semibold text-slate-800">
                        ${event.raised.toLocaleString()}
                        <span className="ml-1 font-normal text-slate-400">
                          raised
                        </span>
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
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <button
                      onClick={() =>
                        toast.error("Editing arrives with the backend pass")
                      }
                      className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-500 hover:text-indigo-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(event)}
                      className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      Delete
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

export default ManageEventsPage;
