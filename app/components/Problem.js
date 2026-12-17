import { FileSpreadsheet, Split, Unplug } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

const problems = [
  {
    icon: Split,
    title: "SEO and email live in different tools",
    text: "Rank data sits in one dashboard. Campaigns live in another. Your team spends the week copying numbers between them.",
  },
  {
    icon: Unplug,
    title: "Campaigns ignore what search already knows",
    text: "Pages that attract the right visitors rarely shape the next email. High-intent traffic lands, then the follow-up is generic.",
  },
  {
    icon: FileSpreadsheet,
    title: "Reporting turns into a spreadsheet project",
    text: "Weekly recaps mean exports, screenshots, and a slide that is already out of date by the time it is shared.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="The problem"
          title="Growth teams are stitching two jobs together by hand."
          description="Search and email should inform each other. Most stacks keep them apart, so decisions lag behind the data."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {problems.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-line bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-accent">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
