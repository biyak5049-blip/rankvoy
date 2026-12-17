
import {
  FileSearch,
  LineChart,
  ListFilter,
  Mail,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Workflow,
  Search,
  Link,
  FileText,
  BarChart3,
} from "lucide-react";

import Container from "./Container";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    title: "SEO",
    description:
      "Discover valuable keywords, improve your website rankings, and monitor your search performance.",
    items: [
      {
        icon: Search,
        title: "Keyword Research",
        text: "Discover relevant keywords and search opportunities to attract the right visitors to your website.",
      },
      {
        icon: LineChart,
        title: "Rank Tracking",
        text: "Monitor keyword positions and track ranking changes to understand your SEO performance.",
      },
      {
        icon: FileSearch,
        title: "On-page Audits",
        text: "Identify page issues, missing information, and content improvements that can support better rankings.",
      },
      {
        icon: Link,
        title: "Backlink Analysis",
        text: "Review backlinks pointing to your website and understand your website's link profile.",
      },
      {
        icon: Sparkles,
        title: "Content Opportunities",
        text: "Find useful content opportunities based on search trends and keyword performance.",
      },
      {
        icon: MousePointerClick,
        title: "Traffic Insights",
        text: "Understand which organic pages attract visitors and support audience growth.",
      },
    ],
  },
  {
    title: "Email Marketing",
    description:
      "Create relevant email campaigns, manage subscribers, and measure campaign performance.",
    items: [
      {
        icon: Mail,
        title: "Campaign Builder",
        text: "Create and manage email campaigns with content designed for your audience.",
      },
      {
        icon: FileText,
        title: "Email Templates",
        text: "Use reusable email templates to create consistent and professional campaigns.",
      },
      {
        icon: Workflow,
        title: "Marketing Automation",
        text: "Set up automated welcome, nurture, and follow-up email sequences.",
      },
      {
        icon: ListFilter,
        title: "Audience Segmentation",
        text: "Organize subscribers into groups based on their interests and activity.",
      },
      {
        icon: ShieldCheck,
        title: "Deliverability",
        text: "Monitor email sending health and support reliable campaign delivery.",
      },
      {
        icon: BarChart3,
        title: "Campaign Analytics",
        text: "Track email opens, clicks, and campaign performance to understand results.",
      },
    ],
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Key features"
          title="Search and email, built to work as one product."
          description="Use the SEO side to decide what matters. Use the email side to reach the people who already showed intent."
        />

        <div className="mt-14 space-y-14">
          {groups.map((group) => (
            <div key={group.title}>
              <div className="max-w-xl">
                <h3 className="text-xl font-semibold text-navy">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {group.description}
                </p>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-line bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-50 text-accent">
                        <Icon size={18} />
                      </span>

                      <h4 className="mt-4 text-base font-semibold text-navy">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-muted">
                        {item.text}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
