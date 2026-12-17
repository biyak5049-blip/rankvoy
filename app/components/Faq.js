"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

const items = [
  {
    question: "Do I still need a separate SEO tool and email platform?",
    answer:
      "Rankvoy is built to cover both. You can track rankings, review on-page issues, and send campaigns from the same workspace, so the weekly export between tools goes away.",
  },
  {
    question: "Can I start on the Free plan?",
    answer:
      "Yes. Free includes one website, 500 contacts, and basic keyword tracking. Move to Standard or Premium when you need more volume, audits, and automations.",
  },
  {
    question: "How does SEO data show up in email?",
    answer:
      "Pages and keywords stay next to the audiences they attract. You can segment from the content people found and measure whether a campaign followed that traffic.",
  },
  {
    question: "Is there a long-term contract?",
    answer:
      "Paid plans are billed monthly. You can stay on Free, upgrade when the workload grows, or talk with P2PClouds about Premium onboarding.",
  },
  {
    question: "Who makes Rankvoy?",
    answer:
      "Rankvoy is built by P2PClouds. The product, support path, and Premium onboarding come from that team.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions teams ask before they switch."
        />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {items.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-soft/80"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  <span className="text-sm font-semibold text-navy sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-accent transition duration-200 ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {open ? (
                  <p className="px-5 pb-5 text-sm leading-6 text-muted">{item.answer}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
