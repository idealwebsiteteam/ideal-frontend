import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// (SEO, Canonical, OG, Twitter)
export const metadata: Metadata = {
  title: "Best Commercial Coffee Machines for Cafes | Automatic & Semi-Automatic Espresso Machines - Ideal Coffee Machine",
  description: "Explore premium commercial coffee machines for cafes, restaurants & hotels. Models include Barista Perfetto, D24 Pro, La Bella Black & White, E61 Elegante & Tech Brew Automatic.",
  
  // Canonical Link
  alternates: {
    canonical: "https://idealcoffeemachines.com/idealcoffeemachines",
  },

  // Favicon/Icon
  icons: {
    icon: "https://idealcoffeemachines.com/images/logo-light.png",
  },

  // Open Graph / Facebook / WhatsApp
  openGraph: {
    type: "website",
    title: "Commercial Coffee Machines for Cafes & Restaurants | Ideal Coffee Machines",
    description: "Explore premium commercial coffee machines for cafes, restaurants & hotels. Professional-grade brewing technology for high-volume performance.",
    url: "https://idealcoffeemachines.com/idealcoffeemachines.html",
    siteName: "Ideal Coffee Machines",
    images: [
      {
        url: "https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1746002722_2470.webp",
        width: 1200,
        height: 1200,
        alt: "Premium Commercial Coffee Machines",
      },
    ],
    locale: "en_US",
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Commercial Coffee Machines for Cafes & Restaurants | Ideal",
    description: "Shop premium espresso machines for cafes, restaurants & hotels. Multi-boiler machines engineered for performance.",
    images: ["https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1746002722_2470.webp"],
    site: "@idealcoffeemachines",
    creator: "@idealcoffeemachines",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}