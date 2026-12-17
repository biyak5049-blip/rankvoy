import { Check } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Button from "./Button";

const plans = [
  {
    name: "Free",
    price: "$0",
    detail: "For trying Rankvoy on one site.",
    cta: "Explore Free Plan",
    featured: false,
    features: [
      "1 website",
      "500 contacts",
      "1,000 emails per month",
      "Basic keyword tracking",
      "Rankvoy branding on emails",
    ],
  },
  {
    name: "Standard",
    price: "$49",
    detail: "For teams running SEO and email together.",
    cta: "Explore Standard Plan",
    featured: true,
    features: [
      "5 websites",
      "10,000 contacts",
      "50,000 emails per month",
      "Rank tracking and on-page audits",
      "Automations and segments",
      "Shared performance reports",
    ],
  },
  {
    name: "Premium",
    price: "$129",
    detail: "For brands that need room to scale.",
    cta: "Explore Premium Plan",
    featured: false,
    features: [
      "25 websites",
      "100,000 contacts",
      "250,000 emails per month",
      "Advanced SEO reporting",
      "Priority deliverability tools",
      "Onboarding with P2PClouds",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple plans for every stage of growth"
          description="Choose the plan that fits your website, audience, and marketing goals."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border bg-white p-7 shadow-sm ${
                plan.featured
                  ? "border-indigo-500 ring-2 ring-indigo-100"
                  : "border-line"
              }`}
            >
              {plan.featured && (
                <span className="mb-4 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                  Most Popular
                </span>
              )}

              <h3 className="text-xl font-bold text-navy">{plan.name}</h3>

              <p className="mt-2 text-sm text-muted">{plan.detail}</p>

              <p className="mt-6 text-4xl font-bold text-navy">
                {plan.price}
                <span className="text-sm font-normal text-muted"> / month</span>
              </p>

              <Button
                href="/pricing"
                className="mt-6 w-full"
                variant={plan.featured ? "primary" : "secondary"}
              >
                {plan.cta}
              </Button>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check
                      size={18}
                      className="mt-0.5 shrink-0 text-indigo-600"
                    />
                    <span className="text-sm text-muted">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}