import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "../components/Container";

export const metadata = {
  title: "Privacy Policy | Rankvoy",
  description: "Learn how Rankvoy handles and protects your information.",
};

const sections = [
  {
    title: "1. Introduction",
    content:
      "This Privacy Policy explains how Rankvoy may collect, use, and protect information when you visit or use our website and services.",
  },
  {
    title: "2. Information We May Collect",
    content:
      "We may collect information you provide when creating an account, contacting us, or using our services. This may include your name, email address, and account details.",
  },
  {
    title: "3. How We Use Information",
    content:
      "Information may be used to provide and improve our services, manage accounts, respond to inquiries, communicate important updates, and maintain website security.",
  },
  {
    title: "4. Cookies and Analytics",
    content:
      "Our website may use cookies and similar technologies to understand website usage, remember preferences, and improve the user experience.",
  },
  {
    title: "5. Information Sharing",
    content:
      "We do not intend to sell personal information. Information may be shared with service providers when necessary to operate and maintain our services, or when required by law.",
  },
  {
    title: "6. Data Security",
    content:
      "We take reasonable measures to help protect information. However, no method of storing or transmitting information online can be guaranteed to be completely secure.",
  },
  {
    title: "7. Your Choices",
    content:
      "You may contact us to ask questions about your information or request updates to account details, subject to applicable requirements.",
  },
  {
    title: "8. Policy Updates",
    content:
      "We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated date.",
  },
  {
    title: "9. Contact Us",
    content:
      "If you have questions about this Privacy Policy, please contact us through the Contact Us page on our website.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />

      <main className="flex-1 bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Legal Information
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
                Privacy Policy
              </h1>

              <p className="mt-4 text-sm text-muted">
                Last updated: December 17, 2026
              </p>
            </div>

            <div className="space-y-8">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="mb-3 text-xl font-semibold text-navy">
                    {section.title}
                  </h2>

                  <p className="text-base leading-7 text-muted">
                    {section.content}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}