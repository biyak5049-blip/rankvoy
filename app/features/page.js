
import Header from "../components/Header";
import Footer from "../components/Footer";
import Features from "../components/Features";

export const metadata = {
  title: "Features | Rankvoy",
  description:
    "Explore Rankvoy features for SEO, email marketing, automation, and campaign analytics.",
};

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Features />
      </main>
      <Footer />
    </>
  );
}
