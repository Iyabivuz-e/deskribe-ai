import { StructuredData } from "./StructuredData"

// components/seo/FAQ.tsx
interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  items: FAQItem[]
}

export function FAQ({ items }: FAQProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  }

  return (
    <>
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {items.map((item, index) => (
            <details key={index} className="group">
              <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-4 bg-card rounded-lg border">
                {item.question}
                <span className="transition group-open:rotate-180">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <div className="px-4 pb-4 text-muted-foreground">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </section>
      <StructuredData data={faqSchema} />
    </>
  )
}