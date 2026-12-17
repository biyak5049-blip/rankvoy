import { ArrowRight, Mail, Search, Send, Users } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

const steps = [
  { icon: Search, label: "Search insights" },
  { icon: Users, label: "Audience segments" },
  { icon: Mail, label: "Campaigns" },
  { icon: Send, label: "Revenue" },
];

export default function Solution() {
  return (
    <section id="solution" className="py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="The solution"
            title="One workspace for the traffic you earn and the emails you send."
            description="Rankvoy keeps keyword movement, on-page opportunities, and campaign performance in the same place. When a topic starts ranking, the audience and the next message are already connected."
          />

          <div className="rounded-2xl border border-line bg-soft p-5 sm:p-6">
            <ol className="space-y-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.label}>
                    <div className="flex items-center gap-4 rounded-xl border border-line bg-white px-4 py-4 transition duration-200 hover:border-indigo-200">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-indigo-600 to-blue-500 text-white">
                        <Icon size={18} />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-accent">
                          0{index + 1}
                        </p>
                        <p className="text-sm font-semibold text-navy">{step.label}</p>
                      </div>
                    </div>
                    {index < steps.length - 1 ? (
                      <div className="flex justify-center py-1 text-indigo-300" aria-hidden="true">
                        <ArrowRight size={16} className="rotate-90" />
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
