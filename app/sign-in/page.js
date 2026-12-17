"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "../components/Container";
import Button from "../components/Button";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    alert("Sign-in UI is ready. Backend authentication is not connected yet.");
  }

  return (
    <>
      <Header />

      <main className="flex flex-1 items-center justify-center bg-soft px-5 py-16">
        <Container>
          <div className="mx-auto max-w-md rounded-2xl border border-line bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold text-navy">Welcome Back</h1>
              <p className="mt-3 text-muted">
                Sign in to continue to your Rankvoy account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-navy">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-lg border border-line px-4 py-3 text-navy outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-navy">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-lg border border-line px-4 py-3 text-navy outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <Button type="submit" className="w-full">
                Sign In
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted">
              Don't have an account?{" "}
              <Link
                href="/sign-up"
                className="font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}