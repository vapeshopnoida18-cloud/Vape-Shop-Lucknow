import HeroSlider from "@/components/HeroSlider";
import HeroSeoHighlights from "@/components/HeroSeoHighlights";
import ProductCatalog from "@/components/ProductCatalog";
import LucknowAwarenessSection from "@/components/LucknowAwarenessSection";
import CustomOrderBanner from "@/components/CustomOrderBanner";
import LucknowLocationInfo from "@/components/LucknowLocationInfo";
import LucknowPublicAwareness from "@/components/LucknowPublicAwareness";
import CommunityFeedbackSection from "@/components/CommunityFeedbackSection";
import FaqSection from "@/components/FaqSection";
import { PRODUCTS } from "@/data/products";
import { SITE_URL, SITE_NAME, absoluteUrl } from "@/lib/site";

export const metadata = {
  title:
    "Vape Shop Lucknow | #1 Authentic Vapes, Pods & 30–45 Min Express Delivery",
  description:
    "Looking for the best Vape Shop in Lucknow? Shop 100% genuine scratch-QR verified disposable vapes, Elfbar, Lost Mary, Uwell Caliburn pod kits & nic salts with 30–45 min delivery in Gomti Nagar, Hazratganj, Indira Nagar & all Lucknow.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Vape Shop Lucknow | Authentic Vapes & 30–45 Min Express Delivery",
    description:
      "Order 100% genuine scratch-QR verified disposable vapes, pod systems, and e-liquids at Vape Shop Lucknow with express delivery across Lucknow.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
  },
};

export default function Home() {
  const catalogListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Best Selling Vapes & Pod Kits at Vape Shop Lucknow",
    url: SITE_URL,
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.slice(0, 12).map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/product/${product.slug}`),
      name: product.name,
    })),
  };

  return (
    <div className="bg-white text-[#1e2223] flex flex-col gap-4 sm:gap-5 lg:gap-6 pb-6 sm:pb-8 lg:pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogListSchema) }}
      />
      {/* Responsive Hero Banner Auto-Slider */}
      <HeroSlider />

      {/* Dedicated SEO Heading & Service Guarantees Component */}
      <HeroSeoHighlights />

      {/* 25-Product SEO Catalog with Category Filters & Detail Page Links */}
      <ProductCatalog />

      {/* Custom Order / Hard-to-Find Coils & Pods CTA (Just below Products) */}
      <CustomOrderBanner />

      {/* Lucknow Vaping Awareness & Health Information */}
      <LucknowAwarenessSection />

      {/* Lucknow Area-Wise Vaping & Regulation Information Tabs */}
      <LucknowLocationInfo />

      {/* 6-Card Commitment to Public Awareness Section */}
      <LucknowPublicAwareness />

      {/* Community Feedback & Reader Resource Section */}
      <CommunityFeedbackSection />

      {/* SEO FAQ Accordion with FAQPage Schema */}
      <FaqSection />
    </div>
  );
}
