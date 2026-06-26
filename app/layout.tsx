import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "SHIVNODE — AI-Driven Data Automation Platform",
    template: "%s | SHIVNODE",
  },
  description:
    "SHIVNODE transforms raw data into actionable intelligence. Automate pipelines, unify sources, and unlock real-time insights with next-generation AI — no code required.",
  keywords: [
    "data automation",
    "AI data platform",
    "data pipeline",
    "ETL automation",
    "real-time analytics",
    "no-code data",
    "machine learning",
    "data orchestration",
  ],
  authors: [{ name: "Shivam Patel" }],
  creator: "Shivam Patel",
  metadataBase: new URL("https://shivnode.ai"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shivnode.ai",
    siteName: "SHIVNODE",
    title: "SHIVNODE — AI-Driven Data Automation Platform",
    description:
      "Automate pipelines, unify data sources, and unlock real-time insights with next-generation AI. No code required.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SHIVNODE — AI-Driven Data Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SHIVNODE — AI-Driven Data Automation Platform",
    description:
      "Automate pipelines, unify data sources, and unlock real-time insights with next-generation AI.",
    images: ["/og-image.png"],
    creator: "@shivnode_ai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
] as const;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${inter.variable} antialiased`}
    >
      <body>
        {}
        <header role="banner" id="site-header" className="site-header">
          <nav
            aria-label="Primary navigation"
            id="primary-nav"
            className="layout-container site-header-inner"
          >
            {/* Logo */}
            <a
              href="/"
              aria-label="SHIVNODE — Return to homepage"
              id="logo-link"
              className="flex items-center gap-1.5 font-heading text-lg font-bold tracking-tight sm:text-xl"
            >
              <img
                src="/icons/cube-16-solid.svg"
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
                className="brightness-0 invert opacity-90"
              />
              <span className="gradient-text">SHIV</span>
              <span>NODE</span>
            </a>

            {/* Desktop navigation */}
            <ul className="hidden items-center gap-6 font-body text-sm font-medium lg:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative py-1 text-mystic-mint/70 transition-colors hover:text-forsythia"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <a
              href="#get-started"
              id="cta-nav"
              className="hidden rounded-full bg-forsythia px-5 py-2 font-heading text-xs font-bold text-oceanic-noir transition-all hover:bg-deep-saffron hover:shadow-lg hover:shadow-forsythia/20 lg:inline-flex lg:items-center lg:gap-1.5"
            >
              Get Started
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </a>

            {/* Mobile hamburger (CSS-only toggle via details/summary) */}
            <details className="group relative lg:hidden" id="mobile-menu-toggle">
              <summary
                className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg transition-colors hover:bg-nocturnal-expedition/50"
                aria-label="Toggle mobile navigation menu"
              >
                {/* Hamburger icon (shown when closed) */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-open:hidden"
                  aria-label="Open menu"
                  role="img"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
                {/* Close icon (shown when open) */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="hidden group-open:block"
                  aria-label="Close menu"
                  role="img"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </summary>

              {/* Mobile menu panel */}
              <section
                className="fixed inset-x-0 top-[var(--nav-height)] bottom-0 z-40 flex flex-col items-center justify-center gap-8 bg-oceanic-noir/98 backdrop-blur-xl"
                aria-label="Mobile navigation"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="font-heading text-2xl font-semibold text-arctic-powder transition-colors hover:text-forsythia"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#get-started"
                  className="mt-4 rounded-full bg-forsythia px-8 py-3 font-heading text-sm font-bold text-oceanic-noir transition-all hover:bg-deep-saffron"
                >
                  Get Started Free
                </a>
              </section>
            </details>
          </nav>
        </header>

        {}
        <main id="main-content" className="flex-1">
          {children}
        </main>

        {}
        <footer role="contentinfo" id="site-footer" className="border-t border-nocturnal-expedition/20">
          <section className="layout-container flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
            <a
              href="/"
              aria-label="SHIVNODE — Return to homepage"
              className="flex items-center gap-1.5 font-heading text-sm font-bold tracking-tight"
            >
              <img
                src="/icons/cube-16-solid.svg"
                alt=""
                aria-hidden="true"
                width={14}
                height={14}
                className="brightness-0 invert opacity-70"
              />
              <span className="gradient-text">SHIV</span>
              <span>NODE</span>
            </a>

            <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-body text-sm text-mystic-mint/50">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-forsythia"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <p className="font-body text-xs text-mystic-mint/30">
              © {new Date().getFullYear()} SHIVNODE. All rights reserved.
            </p>
          </section>
        </footer>
      </body>
    </html>
  );
}
