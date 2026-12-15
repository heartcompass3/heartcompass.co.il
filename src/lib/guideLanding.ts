import { sanity } from './sanity'

const previewToken = import.meta.env.VERCEL_ENV === 'preview' && process.env.SANITY_AUTH_TOKEN
const client = previewToken
  ? sanity.withConfig({ token: previewToken, perspective: 'drafts', useCdn: false })
  : sanity

export function fetchGuideLanding(slug: string, language: 'he' | 'en' = 'he') {
  return client.fetch(
    `
    *[_type == "landingPage" && coalesce(language, "he") == $language && slug.current == $slug][0]{
      _id,
      contentUpdatedAt,
      _updatedAt,
      language,
      title,
      subtitle,
      seoDescription,
      seo{ title, description },
      aiCitation,
      aiContext,
      disambiguatingDescription,
      painTags,
      "imageUrl": mainImage.asset->url,
      "imageAlt": mainImage.alt,
      content,
      bullets,
      cta,
      trustText,
      newsletterConsent,
      newsletterConsentText,
      externalUrl,
      internalToolPath,
      toolCategory,
      "pdfUrl": leadMagnet.asset->url,
      faqItems[]{
        question,
        answer
      },
      interactiveTool{
        eyebrow,
        firstQuestion,
        firstOptions[]{ _key, key, label },
        secondQuestion,
        secondOptions[]{ _key, key, label },
        questions[]{
          _key,
          "prompt": coalesce(prompt, question),
          focus,
          options[]{ _key, label, score, level }
        },
        results[]{
          _key,
          key,
          badge,
          maxScore,
          title,
          text,
          nextStep,
          phrase,
          whatsappTag
        },
        practicalExercise{
          title,
          steps,
          vocabSwapTitle,
          vocabSwapRows[]{ _key, labelSpeech, essenceSpeech }
        },
        whatsappMessagePrefix,
        safetyTitle,
        safetyText
      },
      "translations": *[_type == "landingPage" && !(_id in path("drafts.**")) && defined(slug.current) && (_id == ^.translationOf._ref || translationOf._ref == ^._id)]{
        language,
        slug,
        "hasQuestions": count(interactiveTool.questions) > 0
      }
    }
  `,
    { slug, language },
  )
}
