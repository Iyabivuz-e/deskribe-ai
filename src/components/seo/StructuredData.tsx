// / components/seo/StructuredData.tsx
import Script from 'next/script'

interface StructuredDataProps {
  data: object
}

export function StructuredData({ data }: StructuredDataProps) {
  return (
    <Script
      id="structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

// Example usage in your main page
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Deskribe AI",
  "applicationCategory": "BusinessApplication",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "150"
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "EUR",
    "priceValidUntil": "2025-12-31"
  },
  "operatingSystem": "Web Browser",
  "softwareVersion": "1.0",
  "description": "AI-powered invoice line item generator for professionals",
  "url": "https://your-domain.com",
  "screenshot": "https://your-domain.com/app-screenshot.png",
  "softwareHelp": "https://your-domain.com/help",
  "author": {
    "@type": "Organization",
    "name": "Deskribe AI",
    "url": "https://your-domain.com"
  },
  "provider": {
    "@type": "Organization",
    "name": "Deskribe AI",
    "sameAs": [
      "https://twitter.com/deskribeai",
      "https://linkedin.com/company/deskribeai"
    ]
  }
}
