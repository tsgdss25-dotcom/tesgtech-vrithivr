import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./header.js";
import Footer from "./Footer.js";

// Load fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Global metadata for SEO and sharing
export const metadata = {
  title: {
    default: "Vrithi Montessori School",
    template: "%s | Vrithi Montessori School",
  },
  description:
    "Vrithi Montessori School was established in January 2017, a school that provides everything a parent is looking for in a school; education for life and a place where their child is not one among many but the one who is important and respected for whoever they are.",
  keywords: [
    "Vrithi Montessori",
    "Montessori School",
    "Early Education",
    "Child Development"
  ],
  openGraph: {
    title: "Vrithi Montessori School",
    description:
      "Providing education for life with respect for every child since 2017.",
    url: "https://vrithivr.com",
    siteName: "Vrithi Montessori School",
    images: [
      {
        url: "https://vrithivr.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vrithi Montessori School",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vrithi Montessori School",
    description:
      "Providing education for life with respect for every child since 2017.",
    images: ["https://vrithivr.com/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/School logo_redone.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <div className="mt-20">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
