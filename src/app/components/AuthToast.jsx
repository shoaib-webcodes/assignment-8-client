"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

// One-time notifications triggered by a full-page redirect (e.g. the OAuth
// round-trip to Google), where the page that initiated the flow has already
// unmounted. The flag arrives as ?auth=<key>, is toasted once, then stripped
// from the URL so it never re-fires on refresh.
const authNotifications = {
  "google-success": "Signed in with Google successfully!",
};

const AuthToast = () => {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const flag = params.get("auth");
    if (!flag || !authNotifications[flag]) return;

    toast.success(authNotifications[flag]);

    // Shallow URL cleanup — no server round-trip.
    params.delete("auth");
    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      window.location.pathname + (query ? `?${query}` : ""),
    );
  }, []);

  return null;
};

export default AuthToast;
