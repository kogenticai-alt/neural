import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Neural Investments | Capital and operator support for underrepresented founders",
  description:
    "Virginia-based investment group backing $5-10M-revenue businesses from underrepresented communities with capital, expertise, and shared services.",
  authors: [{ name: "Neural Investments" }],
  openGraph: {
    title:
      "Neural Investments | Capital and operator support for underrepresented founders",
    description:
      "Virginia-based investment group backing $5-10M-revenue businesses from underrepresented communities with capital, expertise, and shared services.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Neural Investments | Capital and operator support for underrepresented founders",
    description:
      "Virginia-based investment group backing $5-10M-revenue businesses from underrepresented communities with capital, expertise, and shared services.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
