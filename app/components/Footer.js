import Container from "./Container";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/getting-started", label: "Getting Started" },
      { href: "/pricing", label: "Pricing" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about-us", label: "About Us" },
      { href: "/contact-us", label: "Contact Us" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-and-conditions", label: "Terms and Conditions" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white py-12">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="/" className="flex items-center gap-2 text-navy">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-600 to-blue-500 text-sm font-bold text-white">
                R
              </span>
              <span className="text-base font-semibold tracking-tight">
                Rankvoy
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              The all-in-one email marketing and SEO platform. Built for teams
              who want search performance and campaigns in one place.
            </p>

            <p className="mt-4 text-sm font-semibold text-navy">
              by P2PClouds
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-semibold text-navy">
                {column.title}
              </p>

              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition hover:text-navy"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Rankvoy. All rights reserved.</p>
          <p>Rankvoy by P2PClouds</p>
        </div>
      </Container>
    </footer>
  );
}