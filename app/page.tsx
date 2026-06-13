import { BusinessProvider } from "@/components/BusinessContext";
import { BusinessSite } from "@/components/BusinessSite";
import { business } from "@/data/business";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: business.description,
    url: business.seo.websiteUrl,
    image: `${business.seo.websiteUrl}${business.seo.openGraphImage}`,
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
      addressCountry: "PK",
    },
    areaServed: business.serviceAreas,
    openingHours: "Mo-Sa 08:00-22:00",
    priceRange: "Contact for estimate",
    sameAs: business.socialLinks.filter((link) => link.href !== "#").map((link) => link.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <BusinessProvider>
        <BusinessSite />
      </BusinessProvider>
    </>
  );
}
