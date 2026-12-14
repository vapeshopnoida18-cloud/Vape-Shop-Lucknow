import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { StoreProvider } from "@/context/StoreContext";
import {
  SITE_URL,
  SITE_NAME,
  WHATSAPP_E164,
  EMBED_SCRIPT_URL,
  EMBED_SITE_SLUG,
  absoluteUrl,
} from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const defaultOgImage = absoluteUrl("/herosectionbanner/dextopbanner1.png");

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vape Shop Lucknow | 100% Authentic Vapes, Pods & Express Delivery",
    template: "%s",
  },
  description:
    "Vape Shop Lucknow — Order 100% genuine scratch-QR verified disposable vapes, pod systems, and premium e-liquids with 30–45 mins express delivery across Gomti Nagar, Hazratganj, Indira Nagar & all Lucknow sectors.",
  keywords: [
    "Vape Shop Lucknow",
    "Vape Shops Lucknow",
    "Vape Store in Lucknow",
    "Best Vape Shop in Lucknow",
    "Buy Vape Online Lucknow",
    "Disposable Vape Lucknow",
    "E-Liquids Lucknow",
    "Vape Delivery Lucknow",
    "Vape Shop Near Me Lucknow",
    "Vape Shop Gomti Nagar",
    "Vape Shop Hazratganj",
  ],
  openGraph: {
    title: "Vape Shop Lucknow | Authentic Vapes & 30–45 Min Delivery",
    description:
      "Shop 100% genuine scratch-QR verified vapes, pods, and e-liquids at Vape Shop Lucknow with instant UPI payment, COD, and express doorstep delivery.",
    url: SITE_URL,
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    images: [
      {
        url: defaultOgImage,
        width: 1983,
        height: 793,
        alt: "Vape Shop Lucknow — Authentic Vapes & 30-45 Min Express Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vape Shop Lucknow | Authentic Vapes & 30–45 Min Delivery",
    description:
      "Order 100% genuine scratch-QR verified vapes, pod systems, and e-liquids across Lucknow in 30–45 minutes.",
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": `${SITE_URL}/#store`,
        name: SITE_NAME,
        alternateName: [
          "Vape Shops Lucknow",
          "Vape Store Lucknow",
          "Vape Delivery Lucknow",
        ],
        url: SITE_URL,
        image: defaultOgImage,
        telephone: WHATSAPP_E164,
        description:
          "Vape Shop Lucknow — 100% authentic scratch-QR verified disposable vapes, pod systems, replacement coils, and e-liquids with express 30-45 minute delivery across Lucknow.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "UP",
          postalCode: "226010",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.8467,
          longitude: 80.9462,
        },
        areaServed: [
          { "@type": "City", name: "Lucknow" },
          { "@type": "Place", name: "Gomti Nagar, Lucknow" },
          { "@type": "Place", name: "Hazratganj, Lucknow" },
          { "@type": "Place", name: "Indira Nagar, Lucknow" },
          { "@type": "Place", name: "Aliganj, Lucknow" },
          { "@type": "Place", name: "Jankipuram, Lucknow" },
          { "@type": "Place", name: "Mahanagar, Lucknow" },
          { "@type": "Place", name: "Aminabad, Lucknow" },
          { "@type": "Place", name: "Vikas Nagar, Lucknow" },
          { "@type": "Place", name: "Rajajipuram, Lucknow" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "10:00",
            closes: "23:30",
          },
        ],
        paymentAccepted: "Cash, UPI, Online Payment",
        currenciesAccepted: "INR",
        priceRange: "₹₹",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: {
          "@id": `${SITE_URL}/#store`,
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-white text-[#1e2223]"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </StoreProvider>
        <script
          src={EMBED_SCRIPT_URL}
          data-site={EMBED_SITE_SLUG}
          defer
        />
      </body>
    </html>
  );
}
