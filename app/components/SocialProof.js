import Container from "./Container";
import SectionHeading from "./SectionHeading";

const logos = ["Northline", "Harbor & Co", "Fieldnote", "Lumenstack", "Brightpath"];

const quotes = [
  {
    quote:
      "Placeholder quote about using Rankvoy to connect weekly rank changes with a nurture sequence.",
    name: "Placeholder name",
    role: "Placeholder role, Placeholder company",
  },
  {
    quote:
      "Placeholder quote about replacing a separate SEO tool and email platform with one report.",
    name: "Placeholder name",
    role: "Placeholder role, Placeholder company",
  },
  {
    quote:
      "Placeholder quote about list growth from organic pages and the campaign that followed.",
    name: "Placeholder name",
    role: "Placeholder role, Placeholder company",
  },
];

function PlaceholderBadge() {
  return (
    <span className="inline-flex rounded-full border border-dashed border-indigo-300 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-accent uppercase">
      Placeholder
    </span>
  );
}

export default function SocialProof() {
  return (
    <section id="social-proof" className="bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Social proof"
          title="Teams will tell this story. These slots are ready for them."
          description="Logos and quotes below are clearly marked placeholders. Replace them with real customers before launch."
        />

        <div className="mt-12 rounded-2xl border border-dashed border-indigo-200 bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-navy">Customer logos</p>
            <PlaceholderBadge />
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {logos.map((logo) => (
              <li
                key={logo}
                className="grid h-16 place-items-center rounded-xl border border-dashed border-line bg-soft text-sm font-semibold text-muted"
              >
                {logo}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {quotes.map((item) => (
            <figure
              key={item.quote}
              className="flex flex-col rounded-2xl border border-dashed border-indigo-200 bg-white p-6"
            >
              <PlaceholderBadge />
              <blockquote className="mt-4 text-sm leading-6 text-navy">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="block font-semibold text-navy">{item.name}</span>
                <span className="text-muted">{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
