import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "../components/Container";
import Button from "../components/Button";

export const metadata = {
  title: "About Us | Rankvoy",
  description:
    "Learn about Rankvoy and its approach to email marketing and SEO.",
};

export default function AboutUsPage() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <section className="bg-soft py-20">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-600">
                About Rankvoy
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
                Bringing Email Marketing and SEO Together
              </h1>

              <p className="mt-6 text-lg leading-8 text-muted">
                Rankvoy brings email marketing and SEO tools together in one
                platform, helping businesses manage campaigns and explore
                opportunities to improve their online presence.
              </p>
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20">
          <Container>
            <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="text-3xl font-bold text-navy">
                  What Is Rankvoy?
                </h2>

                <p className="mt-5 leading-8 text-muted">
                  Rankvoy is designed to bring useful digital marketing
                  activities into one organized workspace. Users can explore
                  SEO insights, build email campaigns, manage workflows, and
                  review campaign performance.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-white p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-navy">
                  Our Focus
                </h3>

                <ul className="mt-5 space-y-4 text-muted">
                  <li>• Simplifying digital marketing workflows</li>
                  <li>• Bringing SEO and email tools together</li>
                  <li>• Supporting organized campaign management</li>
                  <li>• Making performance insights easier to explore</li>
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-soft py-16">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold text-navy">
                Explore What You Can Do
              </h2>

              <p className="mt-4 leading-7 text-muted">
                Discover Rankvoy's tools and find a plan that matches your
                requirements.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button href="/features">Explore Features</Button>
                <Button href="/pricing" variant="secondary">
                  View Pricing
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}