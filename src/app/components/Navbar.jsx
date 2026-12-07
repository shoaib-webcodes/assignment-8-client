"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";
import Image from "next/image";
import toast from "react-hot-toast";

// Private pages — only shown to logged-in users
const privateLinks = [
  { name: "Create Event", path: "/create-event" },
  { name: "Manage Event", path: "/manage-events" },
  { name: "Joined Events", path: "/joined-events" },
];

const Navbar = () => {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Better Auth Session
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // Logout Function
  const handleLogout = async () => {
    setLoading(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            setProfileOpen(false);
            setIsOpen(false);
            toast.success("Logged out successfully!");
            router.replace("/login");
            router.refresh();
          },
        },
      });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo — left side */}
        <Link href="/" className="text-2xl font-extrabold text-white">
          Crowd<span className="text-indigo-500">Fund</span>
        </Link>

        {/* Upcoming Events — middle */}
        <Link
          href="/#upcoming-events"
          className="absolute left-1/2 hidden -translate-x-1/2 font-medium text-slate-300 transition hover:text-indigo-400 md:block"
        >
          Upcoming Events
        </Link>

        {/* Right side — auth controls (desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          {!isPending && !user && (
            <>
              <Link
                href="/login"
                className="rounded-lg border border-slate-700 px-5 py-2.5 font-medium text-slate-200 transition hover:border-indigo-500 hover:text-white"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
              >
                Sign Up
              </Link>
            </>
          )}

          {!isPending && user && (
            <div
              className="relative"
              onMouseEnter={() => setProfileOpen(true)}
              onMouseLeave={() => setProfileOpen(false)}
            >
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-indigo-500 bg-indigo-600 font-bold text-white transition hover:scale-105"
                aria-label="User menu"
                aria-expanded={profileOpen}
              >
                {user.image && !imageError ? (
                  <Image
                    width={44}
                    height={44}
                    src={user.image}
                    alt={user.name || "User"}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user.name?.charAt(0).toUpperCase() ||
                  user.email?.charAt(0).toUpperCase() ||
                  "U"
                )}
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-14 w-56 overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl">
                  <div className="border-b border-slate-700 px-4 py-4">
                    <p className="font-semibold text-white">{user.name}</p>
                    <p className="mt-1 break-all text-sm text-slate-400">
                      {user.email}
                    </p>
                  </div>

                  <div className="p-2">
                    {privateLinks.map((item) => (
                      <Link
                        key={item.path}
                        href={item.path}
                        onClick={() => setProfileOpen(false)}
                        className="block rounded-lg px-4 py-2.5 font-medium text-slate-200 transition hover:bg-slate-800 hover:text-indigo-400"
                      >
                        {item.name}
                      </Link>
                    ))}

                    <button
                      onClick={handleLogout}
                      disabled={loading}
                      className="mt-1 w-full rounded-lg px-4 py-2.5 text-left font-medium text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                    >
                      {loading ? "Logging out..." : "Log Out"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        {!isPending && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-white md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        )}
      </div>

      {/* Mobile Navigation */}
      {isOpen && !isPending && (
        <div className="border-t border-slate-800 bg-slate-950 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <Link
              href="/#upcoming-events"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-2 py-2.5 font-medium text-slate-300 transition hover:text-indigo-400"
            >
              Upcoming Events
            </Link>

            {user ? (
              <>
                <div className="border-b border-slate-800 px-2 pb-3 pt-2">
                  <p className="font-semibold text-white">{user.name}</p>
                  <p className="mt-1 break-all text-sm text-slate-400">
                    {user.email}
                  </p>
                </div>

                {privateLinks.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg px-2 py-2.5 font-medium text-slate-300 transition hover:text-indigo-400"
                  >
                    {item.name}
                  </Link>
                ))}

                <button
                  onClick={handleLogout}
                  disabled={loading}
                  className="mt-1 rounded-lg px-2 py-2.5 text-left font-medium text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                >
                  {loading ? "Logging out..." : "Log Out"}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-2 py-2.5 font-medium text-slate-300 transition hover:text-indigo-400"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg bg-indigo-600 px-2 py-2.5 text-center font-semibold text-white transition hover:bg-indigo-500"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
