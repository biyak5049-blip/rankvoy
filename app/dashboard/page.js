
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { auth } from "../../lib/firebase";

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  // Check logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.replace("/sign-in");
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  // Sign Out Function
  async function handleSignOut() {
    setSigningOut(true);

    try {
      await signOut(auth);
      router.replace("/sign-in");
    } catch (error) {
      alert("Sign out failed. Please try again.");
      setSigningOut(false);
    }
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="font-medium text-indigo-600">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  const menuItems = [
    { name: "Overview", href: "/dashboard", icon: "⌂" },
    { name: "Features", href: "/features", icon: "✦" },
    { name: "Pricing", href: "/pricing", icon: "＄" },
  ];

  const stats = [
    {
      title: "Websites",
      value: "0",
      description: "No websites added yet",
      icon: "🌐",
    },
    {
      title: "Tracked Keywords",
      value: "0",
      description: "No keywords tracked yet",
      icon: "🔍",
    },
    {
      title: "Email Campaigns",
      value: "0",
      description: "No campaigns created yet",
      icon: "✉️",
    },
    {
      title: "Contacts",
      value: "0",
      description: "No contacts added yet",
      icon: "👥",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      {/* Sidebar */}
      <aside className="w-full border-b border-slate-200 bg-white p-6 md:min-h-screen md:w-64 md:border-b-0 md:border-r">

        <Link
          href="/"
          className="text-3xl font-bold text-indigo-600"
        >
          Rankvoy
        </Link>

        <p className="mb-8 mt-2 text-xs text-slate-400">
          YOUR WORKSPACE
        </p>

        <nav className="space-y-2">

          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                item.name === "Overview"
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}

        </nav>

        <div className="mt-8 border-t border-slate-100 pt-6">

          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="w-full rounded-lg px-4 py-3 text-left text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
          >
            {signingOut ? "Signing Out..." : "↪ Sign Out"}
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">

        {/* Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Dashboard Overview
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Welcome to your Rankvoy workspace.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
              {(user.displayName || user.email || "U")
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800">
                {user.displayName || "Rankvoy User"}
              </p>

              <p className="max-w-40 truncate text-xs text-slate-500">
                {user.email}
              </p>
            </div>

          </div>

        </header>

        {/* Welcome Section */}
        <section className="mb-8 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-7 text-white sm:p-9">

          <p className="text-sm font-medium text-indigo-100">
            YOUR RANKVOY WORKSPACE
          </p>

          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
            Welcome, {user.displayName?.split(" ")[0] || "User"}!
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100">
            Manage your SEO performance, email marketing campaigns,
            and website growth from one place.
          </p>

          <Link
            href="/features"
            className="mt-6 inline-block rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Explore Rankvoy Features
          </Link>

        </section>

        {/* Statistics */}
        <section className="mb-10">

          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Workspace Statistics
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >

                <div className="mb-5 flex items-center justify-between">

                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <span className="text-2xl">
                    {stat.icon}
                  </span>

                </div>

                <h3 className="text-3xl font-bold text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {stat.description}
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* Quick Actions */}
        <section className="mb-10">

          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Quick Actions
          </h2>

          <div className="grid gap-5 md:grid-cols-3">

            <Link
              href="/features"
              className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-md"
            >
              <span className="text-2xl">🔍</span>

              <h3 className="mt-4 font-bold text-slate-800">
                SEO Tools
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Explore website optimization and ranking features.
              </p>

            </Link>

            <Link
              href="/features"
              className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-md"
            >
              <span className="text-2xl">✉️</span>

              <h3 className="mt-4 font-bold text-slate-800">
                Email Marketing
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Explore email campaign and automation features.
              </p>

            </Link>

            <Link
              href="/pricing"
              className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-md"
            >
              <span className="text-2xl">⭐</span>

              <h3 className="mt-4 font-bold text-slate-800">
                Manage Plan
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                View available Rankvoy subscription plans.
              </p>

            </Link>

          </div>

        </section>

        {/* Account Information */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">

          <h2 className="mb-5 text-lg font-bold text-slate-900">
            Account Information
          </h2>

          <div className="space-y-4 text-sm">

            <div className="flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-4">
              <span className="text-slate-500">Name</span>
              <span className="font-medium text-slate-800">
                {user.displayName || "Not provided"}
              </span>
            </div>

            <div className="flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-4">
              <span className="text-slate-500">Email</span>
              <span className="font-medium text-slate-800">
                {user.email}
              </span>
            </div>

            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-slate-500">Authentication</span>
              <span className="font-medium text-indigo-600">
                Firebase Authentication
              </span>
            </div>

          </div>

        </section>

      </main>

    </div>
  );
}
