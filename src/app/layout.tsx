import type { Metadata } from "next";
import Link from "next/link";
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Word Counter",
    template: "%s | Word Counter",
  },
  description:
    "Free online word counter. Count words, characters, sentences, and paragraphs instantly — no sign-up.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Word Counter",
    description:
      "Count words, characters, sentences, and paragraphs instantly in your browser.",
    url: "/",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="nav-link" href={href}>
      {children}
    </Link>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand" aria-label="Word Counter home">
              Word Counter
            </Link>
            <nav aria-label="Primary">
              <div className="nav">
                <NavLink href="/about">About</NavLink>
                <NavLink href="/contact">Contact</NavLink>
              </div>
            </nav>
          </div>
        </header>

        <main id="main" className="site-main">
          <div className="container">{children}</div>
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <p className="muted">
              © {new Date().getFullYear()} Word Counter. Built for speed and privacy.
            </p>
            <nav aria-label="Footer">
              <div className="footer-nav">
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
                <Link href="/sitemap.xml">Sitemap</Link>
              </div>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
