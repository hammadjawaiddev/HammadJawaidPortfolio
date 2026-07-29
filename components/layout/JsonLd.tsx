import { SITE } from "@/lib/data";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    jobTitle: SITE.role,
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location,
    },
    email: SITE.email,
    sameAs: [
      "https://github.com/",
      "https://linkedin.com/",
      "https://x.com/",
      "https://dribbble.com/",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
