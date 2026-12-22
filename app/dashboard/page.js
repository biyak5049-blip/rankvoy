
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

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

  async function handleSignOut() {
    setSigningOut(true);

    try {
      await signOut(auth);
      router.replace("/sign-in");
    } catch (error) {
      console.error(error);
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

  const menuGroups = [
    {
      title: "WORKSPACE",
      items: [
        { name: "Overview", href: "/dashboard", icon: "⌂" },
        { name: "All Features", href: "#features", icon: "✦" },
      ],
    },
    {
      title: "EMAIL MARKETING",
      items: [
        {
          name: "Email Campaign Builder",
          href: "/dashboard/campaigns",
          icon: "✉️",
        },
        {
          name: "Email Templates",
          href: "/dashboard/templates",
          icon: "📄",
        },
        {
          name: "Email Scheduling",
          href: "/dashboard/scheduling",
          icon: "🕒",
        },
        {
          name: "Email Testing",
          href: "/dashboard/email-testing",
          icon: "🧪",
        },
      ],
    },
    {
      title: "LINKEDIN",
      items: [
        {
          name: "LinkedIn Campaign Builder",
          href: "/dashboard/linkedin-campaigns",
          icon: "💼",
        },
        {
          name: "Connection Workflows",
          href: "/dashboard/connection-workflows",
          icon: "🔗",
        },
        {
          name: "Profile Visits",
          href: "/dashboard/profile-visits",
          icon: "👤",
        },
        {
          name: "Acceptance-Aware Messaging",
          href: "/dashboard/acceptance-messaging",
          icon: "💬",
        },
        {
          name: "Follow-up Messaging",
          href: "/dashboard/follow-up-messaging",
          icon: "📨",
        },
        {
          name: "Inbox & Reply Tracking",
          href: "/dashboard/inbox-tracking",
          icon: "📥",
        },
        {
          name: "Campaign Analytics",
          href: "/dashboard/campaign-analytics",
          icon: "📊",
        },
        {
          name: "Daily Activity Controls",
          href: "/dashboard/daily-activity-controls",
          icon: "⚙️",
        },
      ],
    },
    {
      title: "ACCOUNT",
      items: [
        {
          name: "Account Settings",
          href: "#account-info",
          icon: "⚙️",
        },
        {
          name: "Billing",
          href: "#billing",
          icon: "💳",
        },
        {
          name: "Usage & Quota",
          href: "#workspace-statistics",
          icon: "📊",
        },
        {
          name: "Pricing Plans",
          href: "#pricing-plans",
          icon: "＄",
        },
      ],
    },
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

  const dashboardFeatures = [
    {
      title: "Email Campaign Builder",
      description: "Create and manage email marketing campaigns.",
      icon: "✉️",
      href: "/dashboard/campaigns",
    },
    {
      title: "Email Templates",
      description: "Create professional emails using templates.",
      icon: "📄",
      href: "/dashboard/templates",
    },
    {
      title: "Email Scheduling",
      description: "Manage your email scheduling records.",
      icon: "🕒",
      href: "/dashboard/scheduling",
    },
    {
      title: "Email Testing",
      description: "Test your emails before sending campaigns.",
      icon: "🧪",
      href: "/dashboard/email-testing",
    },
    {
      title: "LinkedIn Campaign Builder",
      description: "Create and organize LinkedIn campaigns.",
      icon: "💼",
      href: "/dashboard/linkedin-campaigns",
    },
    {
      title: "Connection Workflows",
      description: "Organize your connection workflows.",
      icon: "🔗",
      href: "/dashboard/connection-workflows",
    },
    {
      title: "Profile Visits",
      description: "Manage LinkedIn profile visit records.",
      icon: "👤",
      href: "/dashboard/profile-visits",
    },
    {
      title: "Acceptance-Aware Messaging",
      description: "Manage messages based on connection acceptance.",
      icon: "💬",
      href: "/dashboard/acceptance-messaging",
    },
    {
      title: "Follow-up Messaging",
      description: "Organize follow-up messages for prospects.",
      icon: "📨",
      href: "/dashboard/follow-up-messaging",
    },
    {
      title: "Inbox & Reply Tracking",
      description: "Track inbox messages and replies.",
      icon: "📥",
      href: "/dashboard/inbox-tracking",
    },
    {
      title: "Campaign Analytics",
      description: "Review campaign performance and records.",
      icon: "📊",
      href: "/dashboard/campaign-analytics",
    },
    {
      title: "Daily Activity Controls",
      description: "Manage daily campaign activity limits.",
      icon: "⚙️",
      href: "/dashboard/daily-activity-controls",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      {/* SIDEBAR */}
      <aside className="w-full shrink-0 border-b border-slate-200 bg-white p-5 md:sticky md:top-0 md:h-screen md:w-72 md:overflow-y-auto md:border-b-0 md:border-r md:p-6">

        <Link
          href="/"
          className="text-3xl font-bold text-indigo-600"
        >
          Rankvoy
        </Link>

        <p className="mb-6 mt-2 text-xs tracking-wide text-slate-400">
          YOUR WORKSPACE
        </p>

        <nav className="space-y-6">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 text-[10px] font-bold tracking-widest text-slate-400">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      item.name === "Overview"
                        ? "bg-indigo-50 text-indigo-600"
                        : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
                    }`}
                  >
                    <span className="flex w-6 justify-center text-base">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-7 border-t border-slate-100 pt-5">
          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="w-full rounded-lg px-3 py-3 text-left text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
          >
            {signingOut ? "Signing Out..." : "↪ Sign Out"}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">

        {/* HEADER */}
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

        {/* WELCOME SECTION */}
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
            href="#features"
            className="mt-6 inline-block rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Explore Rankvoy Features
          </Link>
        </section>

        {/* WORKSPACE STATISTICS */}
        <section
          id="workspace-statistics"
          className="mb-10 scroll-mt-6"
        >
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

                  <span className="text-2xl">{stat.icon}</span>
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

        {/* ALL FEATURES */}
        <section id="features" className="mb-10 scroll-mt-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              All Rankvoy Features
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Explore the 12 features available in Rankvoy.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {dashboardFeatures.map((feature, index) => (
              <Link
                href={feature.href}
                key={feature.title}
                className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl transition group-hover:bg-indigo-100">
                    {feature.icon}
                  </div>

                  <span className="text-sm font-semibold text-slate-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-800">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {feature.description}
                </p>

                <p className="mt-4 text-sm font-semibold text-indigo-600">
                  Open Feature →
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* QUICK ACTIONS */}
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
              <h3 className="mt-4 font-bold text-slate-800">SEO Tools</h3>
              <p className="mt-2 text-sm text-slate-500">
                Explore website optimization and ranking features.
              </p>
            </Link>

            <Link
              href="/dashboard/campaigns"
              className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-md"
            >
              <span className="text-2xl">✉️</span>
              <h3 className="mt-4 font-bold text-slate-800">
                Email Marketing
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Open email campaign management.
              </p>
            </Link>

            <Link
              href="#pricing-plans"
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

        {/* BILLING SECTION */}
        <section
          id="billing"
          className="mb-8 scroll-mt-6 rounded-xl border border-slate-200 bg-white p-6"
        >
          <h2 className="text-xl font-bold text-slate-900">
            Billing Information
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Manage your Rankvoy billing information.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Current Plan</p>
              <h3 className="mt-2 text-lg font-bold text-slate-800">
                Free Plan
              </h3>
            </div>

            <div className="rounded-lg bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Payment Method</p>
              <h3 className="mt-2 text-lg font-bold text-slate-800">
                Not Added
              </h3>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-slate-100 p-5">
            <h3 className="font-semibold text-slate-800">
              Billing History
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              No billing history available.
            </p>
          </div>
        </section>

        {/* PRICING PLANS */}
        <section
          id="pricing-plans"
          className="mb-8 scroll-mt-6 rounded-xl border border-slate-200 bg-white p-6"
        >
          <h2 className="text-xl font-bold text-slate-900">
            Pricing Plans
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Explore the available Rankvoy subscription plans.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {["Basic", "Standard", "Premium"].map((plan) => (
              <div
                key={plan}
                className="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-300 hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-slate-800">
                  {plan}
                </h3>

                <p className="mt-3 text-sm text-slate-500">
                  Explore features and benefits included in this plan.
                </p>

                <p className="mt-5 text-sm font-medium text-indigo-600">
                  View plan details
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ACCOUNT INFORMATION */}
        <section
          id="account-info"
          className="scroll-mt-6 rounded-xl border border-slate-200 bg-white p-6"
        >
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
