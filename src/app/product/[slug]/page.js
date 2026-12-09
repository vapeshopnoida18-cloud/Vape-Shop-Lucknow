import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { CATEGORY_PAGES } from "@/data/locations";
import { SITE_URL, SITE_NAME, absoluteUrl } from "@/lib/site";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

function getCategoryHref(categoryLabel) {
  const matched = CATEGORY_PAGES.find((c) => c.category === categoryLabel);
  return matched
    ? absoluteUrl(`/category/${matched.slug}`)
    : absoluteUrl("/#featured");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: `Product Not Found | ${SITE_NAME}`,
    };
  }

  const title = `Buy ${product.name} in Lucknow at ₹${product.price.toLocaleString("en-IN")} | ${SITE_NAME}`;
  const description = `Order 100% genuine ${product.name} online at ${SITE_NAME} for ₹${product.price.toLocaleString("en-IN")} (MRP ₹${product.originalPrice.toLocaleString("en-IN")}). Scratch-QR verified with express 30–45 minute delivery across Gomti Nagar, Hazratganj, and all Lucknow sectors. Cash on Delivery & UPI available.`;
  const pageUrl = absoluteUrl(`/product/${product.slug}`);
  const imageUrl = absoluteUrl(product.image);

  return {
    title,
    description,
    keywords: [
      product.name,
      `Buy ${product.name} Lucknow`,
      `${product.name} price Lucknow`,
      `${product.brand} Vape Lucknow`,
      `${product.category} Lucknow`,
      "Vape Shop Lucknow",
      "Vape Delivery Lucknow",
      "Buy Vape Online Lucknow",
      "Disposable Vape Lucknow",
      "Express Vape Delivery Gomti Nagar",
      "Authentic Vape Lucknow",
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${product.name} — ${SITE_NAME} (₹${product.price.toLocaleString("en-IN")})`,
      description,
      url: pageUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: `${product.name} — ${SITE_NAME}`,
        },
      ],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${SITE_NAME}`,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort((a, b) => (a.category === product.category ? -1 : 1))
    .slice(0, 4);

  const productUrl = absoluteUrl(`/product/${product.slug}`);
  const imageUrl = absoluteUrl(product.image);
  const categoryUrl = getCategoryHref(product.category);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [imageUrl],
    description: product.description,
    sku: product.id,
    mpn: product.slug,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.price,
      validFrom: "2026-01-01T00:00:00+05:30",
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: product.price >= 1500 ? 0 : 49,
          currency: "INR",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "IN",
          addressRegion: ["UP"],
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 0,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "IN",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 2,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
      seller: {
        "@type": "Store",
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewsCount,
      bestRating: "5",
      worstRating: "1",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: product.category,
        item: categoryUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}

