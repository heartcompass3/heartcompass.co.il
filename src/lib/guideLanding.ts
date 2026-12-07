import { sanity } from './sanity'

export function fetchGuideLanding(slug: string) {
  return sanity.fetch(`
    *[_type == "landingPage" && slug.current == $slug][0]{
      title,
      subtitle,
      seoDescription,
      "imageUrl": mainImage.asset->url,
      content,
      bullets,
      cta,
      trustText,
      newsletterConsent,
      newsletterConsentText,
      externalUrl,
      toolCategory,
      "pdfUrl": leadMagnet.asset->url,
      faqItems[]{
        question,
        answer
      }
    }
  `, { slug });
}
