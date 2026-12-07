import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AuthToast from "./components/AuthToast";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "CrowdFund — Crowdfunding & Events",
  description:
    "CrowdFund connects creators with backers. Start a campaign, discover upcoming events, and fund the ideas you believe in.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <Navbar />
        {children}
        <Footer />
        {/* Global toast host — survives page navigation (e.g. after login) */}
        <Toaster position="top-right" />
        {/* Fires one-time auth toasts after full-page redirects (Google sign-in) */}
        <AuthToast />
      </body>
    </html>
  );
}
