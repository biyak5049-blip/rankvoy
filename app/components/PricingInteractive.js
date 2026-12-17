
import { Check, Minus } from "lucide-react";
import {
  pricingPlans,
  comparisonGroups,
  pricingFaqs,
} from "../data/pricing";

import Button from "./Button";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

export default function PricingInteractive() {
  return (
    <div>
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Simple plans that grow with your business."
            description="Choose the right Rankvoy plan for your SEO and email marketing needs."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <article
                key={plan.id}
                className={`flex flex-col rounded-2xl border p-7 ${
                  plan.featured
                    ? "border-indigo-400 shadow-xl shadow-indigo-500/10"
                    : "border-line"
                }`}
              >
                <h2 className="text-xl font-bold text-navy">
                  {plan.name}
                </h2>

                <p className="mt-4 text-4xl font-bold text-navy">
                  {plan.price}
                  <span className="text-sm font-normal text-muted">
                    {" "}/ month
                  </span>
                </p>

                <p className="mt-3 text-sm text-muted">
                  {plan.detail}
                </p>

                <ul className="my-7 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-navy"
                    >
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-indigo-600"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  href={plan.href}
                  variant={plan.featured ? "primary" : "secondary"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16">
        <Container>
          <SectionHeading
            eyebrow="Compare plans"
            title="Compare all features"
            description="See what is included in each Rankvoy plan."
          />

          <div className="mt-10 overflow-x-auto rounded-xl border border-line bg-white">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b border-line">
                  <th className="p-4">Features</th>
                  {pricingPlans.map((plan) => (
                    <th key={plan.id} className="p-4 text-center">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparisonGroups.map((group) => (
                  <FragmentGroup key={group.category} group={group} />
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently asked questions"
            description="Find answers to common questions about Rankvoy pricing."
          />

          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {pricingFaqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border border-line p-5"
              >
                <summary className="cursor-pointer font-semibold text-navy">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

function FragmentGroup({ group }) {
  return (
    <>
      <tr className="bg-soft/60">
        <th colSpan={4} className="p-4 text-sm font-semibold text-navy">
          {group.category}
        </th>
      </tr>

      {group.rows.map((row) => (
        <tr key={row.label} className="border-t border-line">
          <td className="p-4 text-sm text-navy">{row.label}</td>

          {[row.free, row.standard, row.premium].map((value, index) => (
            <td key={index} className="p-4 text-center text-sm">
              {typeof value === "boolean" ? (
                value ? (
                  <Check className="mx-auto text-green-600" size={18} />
                ) : (
                  <Minus className="mx-auto text-muted" size={18} />
                )
              ) : (
                value
              )}
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
