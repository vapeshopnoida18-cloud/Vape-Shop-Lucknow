import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import ProductDetailClient from "@/components/ProductDetailClient";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vapeshoplucknow.com";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found | Vape Shop Lucknow",
    };
  }

  const title = `Buy ${product.name} in Lucknow at ₹${product.price.toLocaleString("en-IN")} | Vape Shop Lucknow`;
  const description = `Order 100% genuine ${product.name} online at Vape Shop Lucknow for ₹${product.price.toLocaleString("en-IN")} (MRP ₹${product.originalPrice.toLocaleString("en-IN")}). Scratch-QR verified with express 30–45 minute delivery across Gomti Nagar, Hazratganj, and all Lucknow sectors. Cash on Delivery & UPI available.`;
  const pageUrl = `${siteUrl}/product/${product.slug}`;
  const imageUrl = `${siteUrl}${product.image}`;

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
      title: `${product.name} — Vape Shop Lucknow (₹${product.price.toLocaleString("en-IN")})`,
      description,
      url: pageUrl,
      siteName: "Vape Shop Lucknow",
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: `${product.name} — Vape Shop Lucknow`,
        },
      ],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Vape Shop Lucknow`,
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

  const productUrl = `${siteUrl}/product/${product.slug}`;
  const imageUrl = `${siteUrl}${product.image}`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [imageUrl],
    description: product.description,
    sku: product.id,
    mpn: product.slug,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.price,
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Store",
        name: "Vape Shop Lucknow",
        url: siteUrl,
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
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${siteUrl}/#featured`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.category,
        item: `${siteUrl}/category/${product.category.toLowerCase().replace(/ /g, "-")}`,
      },
      {
        "@type": "ListItem",
        position: 4,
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

