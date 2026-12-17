import Link from "next/link";
import Container from "./components/Container";
import Button from "./components/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-soft px-5 py-16">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="text-8xl font-extrabold tracking-tight text-indigo-600">
            404
          </p>

          <h1 className="mt-6 text-3xl font-bold text-navy sm:text-4xl">
            Page Not Found
          </h1>

          <p className="mt-4 leading-7 text-muted">
            Sorry, the page you are looking for doesn't exist or may have
            been moved.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/">
              Back to Home
            </Button>

            <Button href="/contact-us" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}