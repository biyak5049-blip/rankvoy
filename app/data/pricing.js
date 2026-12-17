export const pricingPlans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    numericPrice: 0,
    detail: "For trying Rankvoy on one site.",
    cta: "Create a free account",
    href: "/sign-up?plan=free",
    featured: false,
    limits: {
      websites: "1 website",
      contacts: "500 contacts",
      emails: "1,000 emails / month",
    },
    features: [
      "1 website",
      "500 contacts",
      "1,000 emails per month",
      "Basic keyword tracking",
      "Rankvoy branding on emails",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    price: "$49",
    numericPrice: 49,
    detail: "For teams running SEO and email together.",
    cta: "Start Standard",
    href: "/sign-up?plan=standard",
    featured: true,
    limits: {
      websites: "5 websites",
      contacts: "10,000 contacts",
      emails: "50,000 emails / month",
    },
    features: [
      "5 websites",
      "10,000 contacts",
      "50,000 emails per month",
      "Rank tracking and on-page audits",
      "Automations and segments",
      "Shared performance reports",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$129",
    numericPrice: 129,
    detail: "For brands that need room to scale.",
    cta: "Talk to sales",
    href: "/contact-us?topic=premium",
    featured: false,
    limits: {
      websites: "25 websites",
      contacts: "100,000 contacts",
      emails: "250,000 emails / month",
    },
    features: [
      "25 websites",
      "100,000 contacts",
      "250,000 emails per month",
      "Advanced SEO reporting",
      "Priority deliverability tools",
      "Onboarding with P2PClouds",
    ],
  },
];

export const comparisonGroups = [
  {
    category: "Workspace & volume",
    rows: [
      { label: "Connected websites", free: "1", standard: "5", premium: "25" },
      { label: "Contacts", free: "500", standard: "10,000", premium: "100,000" },
      { label: "Monthly email sends", free: "1,000", standard: "50,000", premium: "250,000" },
    ],
  },
  {
    category: "SEO capabilities",
    rows: [
      { label: "Basic keyword tracking", free: true, standard: true, premium: true },
      { label: "Full rank tracking", free: false, standard: true, premium: true },
      { label: "On-page audits", free: false, standard: true, premium: true },
      { label: "Advanced SEO reporting", free: false, standard: false, premium: true },
    ],
  },
  {
    category: "Email & reporting",
    rows: [
      { label: "Campaign builder", free: true, standard: true, premium: true },
      { label: "Automations and segments", free: false, standard: true, premium: true },
      { label: "Shared performance reports", free: false, standard: true, premium: true },
      { label: "Priority deliverability tools", free: false, standard: false, premium: true },
    ],
  },
  {
    category: "Branding & onboarding",
    rows: [
      {
        label: "Email branding",
        free: "Rankvoy branding",
        standard: "No Rankvoy branding",
        premium: "No Rankvoy branding",
      },
      { label: "Onboarding with P2PClouds", free: false, standard: false, premium: true },
    ],
  },
];

export const pricingFaqs = [
  {
    question: "Can I start on the Free plan without a credit card?",
    answer:
      "Yes. Free includes 1 website, 500 contacts, 1,000 emails per month, and basic keyword tracking. Note: account signup and billing flows on this site are currently frontend placeholders until backend integration is connected.",
  },
  {
    question: "Is there a long-term contract?",
    answer:
      "No. Paid plans (Standard and Premium) are billed monthly. You can start on Free, upgrade as traffic and list size grow, or speak with P2PClouds about Premium onboarding.",
  },
  {
    question: "What happens when I outgrow my contact or website limit?",
    answer:
      "You can move from Free to Standard (up to 5 websites and 10,000 contacts) or Premium (up to 25 websites and 100,000 contacts). Live plan upgrades will connect to backend billing once enabled.",
  },
  {
    question: "Does Premium include help getting set up?",
    answer:
      "Yes. The Premium plan includes dedicated onboarding with P2PClouds along with advanced SEO reporting and priority deliverability tools.",
  },
];