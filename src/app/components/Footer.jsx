import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        {/* Brand */}
        <div>
          <Link href="/" className="text-2xl font-extrabold text-white">
            Crowd<span className="text-indigo-500">Fund</span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Back bold ideas and unforgettable events. Start a campaign, rally
            your community, and turn momentum into results.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h3>

          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link
                href="/#upcoming-events"
                className="transition hover:text-indigo-400"
              >
                Upcoming Events
              </Link>
            </li>
            <li>
              <Link
                href="/create-event"
                className="transition hover:text-indigo-400"
              >
                Create Event
              </Link>
            </li>
            <li>
              <Link
                href="/manage-events"
                className="transition hover:text-indigo-400"
              >
                Manage Event
              </Link>
            </li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Account
          </h3>

          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/login" className="transition hover:text-indigo-400">
                Sign In
              </Link>
            </li>
            <li>
              <Link href="/signup" className="transition hover:text-indigo-400">
                Sign Up
              </Link>
            </li>
            <li>
              <Link
                href="/joined-events"
                className="transition hover:text-indigo-400"
              >
                Joined Events
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-7xl px-6 py-6 text-center text-xs text-slate-500">
          © 2026 CrowdFund. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
