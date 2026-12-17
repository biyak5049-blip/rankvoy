import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "../components/Container";

export const metadata = {
  title: "FAQ | Rankvoy",
  description: "Find answers to frequently asked questions about Rankvoy.",
};

const faqs = [
  {
    question: "What is Rankvoy?",
    answer:
      "Rankvoy is a digital marketing platform that brings email marketing and SEO tools together in one place.",
  },
  {
    question: "What can I do with Rankvoy?",
    answer:
      "You can explore SEO tools, create email campaigns, manage marketing workflows, and review campaign analytics.",
  },
  {
    question: "Does Rankvoy offer a free plan?",
    answer:
      "Rankvoy's pricing page includes a Free plan. Visit the Pricing page to review the available plans and features.",
  },
  {
    question: "Can I upgrade my plan?",
    answer:
      "You can review the available plans on the Pricing page. Plan changes depend on the account and billing features made available by Rankvoy.",
  },
  {
    question: "Does Rankvoy support email automation?",
    answer:
      "Rankvoy presents email marketing and automation features. Available automation options may depend on your selected plan.",
  },
  {
    question: "Can I use Rankvoy for SEO?",
    answer:
      "Yes. Rankvoy includes SEO-related tools designed to help users explore keywords and website performance.",
  },
  {
    question: "How can I contact Rankvoy?",
    answer:
      "Visit the Contact Us page and submit the contact form with your question.",
  },
  {
    question: "Is Rankvoy available on mobile devices?",
    answer:
      "The website is designed to adapt to different screen sizes, including mobile phones, tablets, and desktops.",
  },
];

export default function FAQPage() {
  return (
    <>
      <Header />

      <main className="flex-1 bg-soft py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Help Center
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
                Frequently Asked Questions
              </h1>

              <p className="mt-5 leading-7 text-muted">
                Find answers to common questions about Rankvoy, its features,
                and pricing.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-xl border border-line bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                    {faq.question}

                    <span className="text-xl text-indigo-600 transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 leading-7 text-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}