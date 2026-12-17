import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "../components/Container";
import Button from "../components/Button";

export const metadata = {
  title: "Getting Started | Rankvoy",
  description: "Learn how to get started with Rankvoy.",
};

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Sign up for Rankvoy and create your account to get started.",
  },
  {
    number: "02",
    title: "Set Up Your Website",
    description:
      "Add your website details to begin exploring SEO tools and website insights.",
  },
  {
    number: "03",
    title: "Explore Features",
    description:
      "Discover email campaigns, SEO tools, automation, and analytics.",
  },
  {
    number: "04",
    title: "Launch Your First Campaign",
    description:
      "Create your campaign, prepare your content, and review it before launching.",
  },
];

export default function GettingStartedPage() {
  return (
    <>
      <Header />

      <main className="flex-1 bg-white">
        <section className="bg-soft py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Getting Started
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
                Start Growing with Rankvoy
              </h1>

              <p className="mt-5 text-lg leading-8 text-muted">
                Follow these simple steps to explore Rankvoy and make the most
                of its email marketing and SEO tools.
              </p>

              <div className="mt-8 flex justify-center">
                <Button href="/sign-up?plan=free">
                  Create Your Account
                </Button>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold text-navy">
                  Get Started in 4 Steps
                </h2>
                <p className="mt-3 text-muted">
                  Everything you need to begin your journey.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-600">
                      {step.number}
                    </span>

                    <h3 className="text-xl font-semibold text-navy">
                      {step.title}
                    </h3>

                    <p className="mt-3 leading-7 text-muted">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}