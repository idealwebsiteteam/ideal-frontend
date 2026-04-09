import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles/globals.scss";
import Provider from './provider'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import AuthProvider from '@/components/authProvider/AuthProvider'
import AddToCartWrapper from "./addToCartWrapper"
import Link from "next/link";
import GetInTouchComp from './getInTouchComp'
import Script from "next/script";
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/pagination';


export const metadata: Metadata = {
  title: "Ideal Coffee",
  description: "best coffee machine in the world",
  verification: {
    google: "o8OtDWhTVkK46FQ-DUdj_7SsoZudt6Zgi3DobOCu6aw"
  },
  metadataBase: new URL('https://idealcoffeemachines.com'),
  alternates: {
    canonical: '/',  // for homepage
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager and Analytics Scripts */}
        <Script
          id="google-analytics-loader"
          strategy="beforeInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-9R408H977H"
        />
        <Script
          id="google-analytics-config"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9R408H977H');
            `
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Ideal Coffee Machines",
              "alternateName": "IGM",
              "url": "https://idealcoffeemachines.com/",
              "logo": "https://idealcoffeemachines.com/images/product_logo.png",
              "sameAs": [
                "https://www.instagram.com/idealcoffeemachines/",
                "https://www.facebook.com/idealkitchenappliances/"
              ]
            })
          }
          }
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `history.scrollRestoration = "manual"`,
          }}
        />
      </head>
      <body className="flex gap-0 flex-col min-h-screen !overflow-auto" suppressHydrationWarning={true}>
        <Provider>
          <AuthProvider>
            <Header />
            <main className="grow">
              {children}
            </main>
            <Footer />
            <GetInTouchComp />
          </AuthProvider>
        </Provider>
      </body>
    </html >
  );
}
