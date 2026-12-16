import { HomeClient } from "./components/HomeClient";
import { COMPANY_INFO } from "./data/nirma";

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.legalName,
    alternateName: COMPANY_INFO.shortName,
    url: COMPANY_INFO.website,
    foundingDate: COMPANY_INFO.established,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lele-05, Godawari",
      addressLocality: "Lalitpur",
      addressCountry: "NP",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <HomeClient />
    </>
  );
}
