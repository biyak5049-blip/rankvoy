import { ArrowRight } from "lucide-react";
import Button from "./Button";
import Container from "./Container";

export default function FinalCta() {
  return (
    <section id="final-cta" className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
          <div
            className="pointer-events-none absolute -top-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-indigo-500/40 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Put SEO and email on the same page.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Open a free Rankvoy workspace, connect one site, and send the next
              campaign from the traffic you already earned.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="#pricing">
                Start free
                <ArrowRight size={16} />
              </Button>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Review features
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
