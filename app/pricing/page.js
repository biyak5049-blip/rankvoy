import Header from "../components/Header";
import Footer from "../components/Footer";
import PricingInteractive from "../components/PricingInteractive";

export const metadata = {
  title: "Pricing | Rankvoy",
  description:
    "Compare Rankvoy pricing plans and choose the right plan for your business.",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PricingInteractive />
      </main>
      <Footer />
    </>
  );
}