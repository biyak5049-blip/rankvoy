"use client";

import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "../components/Container";
import Button from "../components/Button";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    alert("Contact form UI is ready. Message submission is not connected yet.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <>
      <Header />

      <main className="flex-1 bg-soft py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Contact Us
              </p>

              <h1 className="text-4xl font-bold text-navy sm:text-5xl">
                We'd Love to Hear From You
              </h1>

              <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted">
                Have a question about Rankvoy? Send us a message using the
                form below.
              </p>
            </div>

            <div className="grid gap-10 rounded-2xl border border-line bg-white p-6 shadow-sm md:grid-cols-5 md:p-10">
              <div className="md:col-span-2">
                <h2 className="text-2xl font-semibold text-navy">
                  Get in Touch
                </h2>

                <p className="mt-4 leading-7 text-muted">
                  Whether you need product information or have a general
                  question, we're here to help.
                </p>

                <div className="mt-8 rounded-xl bg-soft p-5">
                  <h3 className="font-semibold text-navy">
                    Need Assistance?
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Complete the contact form and share your question with
                    our team.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5 md:col-span-3"
              >
                <div>
                  <label className="mb-2 block text-sm font-medium text-navy">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-lg border border-line px-4 py-3 text-navy outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-navy">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-line px-4 py-3 text-navy outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-navy">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    required
                    className="w-full rounded-lg border border-line px-4 py-3 text-navy outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-navy">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    rows={5}
                    required
                    className="w-full resize-y rounded-lg border border-line px-4 py-3 text-navy outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}