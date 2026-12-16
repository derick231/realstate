import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nirmagroup.com"),
  title: {
    default: "Nirma Group of Company Pvt. Ltd. | Real Estate, Construction, Hospitality & Investment",
    template: "%s | Nirma Group of Company Pvt. Ltd.",
  },
  description:
    "Nirma Group of Company Pvt. Ltd. is a diversified enterprise headquartered in Lalitpur, Nepal (Est. 2021), shaping lasting value across real estate, construction, hospitality & tourism, and strategic investment.",
  keywords: [
    "Nirma Group",
    "Nirma Group of Company Pvt. Ltd.",
    "Nepal real estate development",
    "construction Nepal",
    "hospitality Nepal",
    "strategic investment Nepal",
    "Lalitpur",
    "Kathmandu",
    "Pokhara",
  ],
  openGraph: {
    title: "Nirma Group of Company Pvt. Ltd. — Building Tomorrow. Creating Lasting Value.",
    description:
      "Diversified enterprise in Nepal operating across real estate, construction, hospitality & tourism, and strategic investment.",
    url: "https://nirmagroup.com",
    siteName: "Nirma Group of Company Pvt. Ltd.",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-architecture.webp",
        width: 1184,
        height: 864,
        alt: "Nirma Group of Company Pvt. Ltd. — Contemporary Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nirma Group of Company Pvt. Ltd.",
    description:
      "Shaping opportunities across real estate, construction, hospitality, and strategic investment in Nepal and international markets.",
    images: ["/images/hero-architecture.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-ivory text-charcoal font-sans">
        {children}
      </body>
    </html>
  );
}
