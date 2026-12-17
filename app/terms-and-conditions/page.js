
import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "../components/Container";

export const metadata = {
  title: "Terms and Conditions | Rankvoy",
  description: "Read the terms and conditions for using Rankvoy.",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <Header />

      <main className="flex-1 py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold text-indigo-600">
              Legal
            </p>

            <h1 className="mt-3 text-4xl font-bold text-navy">
              Terms and Conditions
            </h1>

            <p className="mt-4 text-sm text-muted">
              Last updated: December 17, 2026
            </p>

            <div className="mt-10 space-y-8 text-sm leading-7 text-muted">
              <section>
                <h2 className="text-xl font-semibold text-navy">
                  1. Introduction
                </h2>
                <p className="mt-3">
                  Welcome to Rankvoy. These Terms and Conditions explain the
                  rules for accessing and using the Rankvoy website and
                  services.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-navy">
                  2. Use of Services
                </h2>
                <p className="mt-3">
                  You agree to use Rankvoy responsibly and only for lawful
                  purposes. You must not misuse the platform or interfere
                  with its operation.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-navy">
                  3. User Accounts
                </h2>
                <p className="mt-3">
                  You are responsible for providing accurate account
                  information and keeping your login credentials secure.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-navy">
                  4. Plans and Payments
                </h2>
                <p className="mt-3">
                  Rankvoy may offer Free and paid subscription plans. Plan
                  features and prices will be displayed on the Pricing page.
                  Payment and subscription functionality may require
                  additional setup.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-navy">
                  5. Intellectual Property
                </h2>
                <p className="mt-3">
                  Rankvoy branding, website design, and original platform
                  content are protected by applicable intellectual property
                  laws.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-navy">
                  6. Limitation of Liability
                </h2>
                <p className="mt-3">
                  Rankvoy is provided subject to applicable law. We do not
                  guarantee uninterrupted access or specific SEO and email
                  marketing results.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-navy">
                  7. Changes to These Terms
                </h2>
                <p className="mt-3">
                  These terms may be updated when the services or business
                  requirements change. Updated terms will be published on
                  this page.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-navy">
                  8. Contact
                </h2>
                <p className="mt-3">
                  For questions about these terms, please contact the
                  Rankvoy team through the Contact Us page.
                </p>
              </section>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}
