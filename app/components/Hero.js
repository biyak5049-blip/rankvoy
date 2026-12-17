import { ArrowRight } from "lucide-react";
import Button from "./Button";
import Container from "./Container";
import DashboardMockup from "./DashboardMockup";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-indigo-200/50 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-fade-up inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold tracking-wide text-accent">
            Email marketing + SEO
          </p>
          <h1 className="animate-fade-up delay-1 mt-6 text-4xl font-semibold tracking-tight text-navy sm:text-5xl sm:leading-[1.1] lg:text-6xl">
            Grow search traffic and turn it into email revenue.
          </h1>
          <p className="animate-fade-up delay-2 mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Rankvoy is the all-in-one platform that connects keyword performance
            with campaigns, segments, and automations. See what ranks, then send
            the message that converts.
          </p>
          <div className="animate-fade-up delay-3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="#pricing">
              Start free
              <ArrowRight size={16} />
            </Button>
            <Button href="#how-it-works" variant="secondary">
              See how it works
            </Button>
          </div>
        </div>

        <div className="animate-fade-up delay-3 mx-auto mt-14 max-w-5xl">
          <DashboardMockup />
        </div>
      </Container>
    </section>
  );
}
