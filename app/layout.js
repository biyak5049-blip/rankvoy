import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Rankvoy | Email Marketing and SEO in One Platform";
const description =
  "Rankvoy is the all-in-one email marketing and SEO platform that connects search performance with campaigns, so you can grow organic traffic and turn it into revenue.";

export const metadata = {
  title,
  description,
  keywords: [
    "Rankvoy",
    "email marketing",
    "SEO platform",
    "rank tracking",
    "email automation",
    "P2PClouds",
  ],
  applicationName: "Rankvoy",
  authors: [{ name: "P2PClouds" }],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Rankvoy",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-navy">
        {children}
      </body>
    </html>
  );
}
