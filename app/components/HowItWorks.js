import Container from "./Container";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    step: "01",
    title: "Connect your site and audience",
    text: "Add the properties you want to rank and the list you already email. Rankvoy keeps both in one workspace.",
  },
  {
    step: "02",
    title: "See what is ranking and who it reaches",
    text: "Watch keyword movement and the pages that bring subscribers, so the next campaign starts from evidence.",
  },
  {
    step: "03",
    title: "Send the campaign that fits",
    text: "Build the message, segment the audience, and measure opens, clicks, and the search traffic behind them.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="From search signal to sent campaign in three steps."
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl border border-line p-6 transition duration-200 hover:border-indigo-200 hover:bg-soft"
            >
              <span className="text-sm font-semibold tracking-widest text-accent">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
