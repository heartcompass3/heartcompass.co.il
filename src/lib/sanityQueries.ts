// src/lib/sanityQueries.ts
// ─── עדכון: ARTICLE_BY_SLUG_QUERY כולל עכשיו faqItems ───────────

export const HOME_PAGE_QUERY = /* groq */ `
*[_type == "homePage" && _id == $homeId][0]{
  seo{
    ...,
    ogImage{ alt, asset->{url} }
  },
  hero,
  "heroImageDims": hero.image.asset->metadata.dimensions{ width, height },
  h1,

  introParagraph,
  introParagraphRich,

  cards,
  methodHeading,
  methodTitle,
  methodIntro,
  msa,
  faq,
  aiCitation,
  painTags,
  aiContext,
  bottomCtaText,
  bottomCtaHref
}
`

export const CONTACT_PAGE_QUERY = /* groq */ `
*[_type == "contactPage"][0]{
  seo{
    ...,
    ogImage{ alt, asset->{url} }
  },
  left{
    title,
    text,
    ctaLabel,
    helper
  },
  right{
    titleLine1,
    titleLine2,
    ctaLabel,
    helper
  }
}
`

export const VIDEO_PAGE_QUERY = /* groq */ `
*[_type == "page" && slug.current == "videos"][0]{
  _id,
  _updatedAt,
  contentUpdatedAt,
  title,
  excerpt,
  body,
  aiCitation,
  painTags,
  aiContext,
  seo{
    title,
    description,
    canonical,
    noindex,
    ogImage{
      alt,
      asset->{url}
    }
  }
}
`

export const SITE_SETTINGS_QUERY = /* groq */ `
*[_type == "siteSettings"][0]{
  title,

  contact{
    email
  },

  nav[]{
    label,
    href,
    children[]{
      label,
      href
    }
  },

  footerLinks[]{
    label,
    href
  },

  socials[]{
    label,
    href,
    icon
  },

  whatsapp{
    label,
    href
  },

  whatsappWarmups[]{
    label,
    message
  },

  tracking{
    enabled,
    gaMeasurementId,
    metaPixelId,
    tiktokPixelId
  }
}
`

// =======================
// Articles (Sanity)
// =======================

export const ARTICLES_QUERY = /* groq */ `
*[_type == "article" && coalesce(language, "he") == "he"]
| order(coalesce(publishedAt, _createdAt) desc)
{
  _id,
  title,
  goldLine,
  slug,
  excerpt,
  publishedAt,
  contentRole,
  insightPlacement,
  searchPhrases,
  authorLine,
  mainImage{
    alt,
    asset->{
      url
    }
  },
  author->{
    name
  },
  tags,
  painTags,
  pains[]->{ title, "slug": slug.current }
}
`

export const ENGLISH_ARTICLES_QUERY = /* groq */ `
*[_type == "article" && language == "en"]
| order(coalesce(publishedAt, _createdAt) desc)
{
  _id,
  title,
  goldLine,
  slug,
  excerpt,
  publishedAt,
  contentRole,
  insightPlacement,
  searchPhrases,
  authorLine,
  mainImage{
    alt,
    asset->{
      url
    }
  },
  author->{
    name
  },
  tags,
  painTags,
  pains[]->{ title, "slug": slug.current }
}
`

export const ARTICLE_BY_SLUG_QUERY = /* groq */ `
*[_type == "article" && coalesce(language, "he") == $language && slug.current == $slug][0]{
  _id,
  _updatedAt,
  language,
  translationOf,
  "translations": *[_type == "article" && !(_id in path("drafts.**")) && defined(slug.current) && (_id == ^.translationOf._ref || translationOf._ref == ^._id)]{language, slug},
  title,
  goldLine,
  slug,
  excerpt,
  publishedAt,
  contentUpdatedAt,
  yossiReviewedOn,
  authorLine,
  seo{ title, description },
  contentRole,
  insightPlacement,
  searchPhrases,
  mainImage{
    alt,
    asset->{
      url
    }
  },
  author->{
    name
  },
  tags,
  painTags,
  pains[]->{ title, "slug": slug.current },
  aiCitation,
  aiContext,
  sources[]{
    title, authors, publisher, year, url, sourceType, note
  },
  keyTakeaways{
    heading,
    items
  },
  body[]{
    ...,
    _type == "image" => {
      ...,
      asset->{ url, metadata{ dimensions } }
    }
  },
  cta{
    heading,
    text,
    buttonLabel,
    buttonHref
  },
  faqItems[]{
    question,
    answer
  }
}
`

// מאמרים נוספים — אוטומטי לפי תגיות משותפות, ללא המאמר הנוכחי.
// מיון לפי כמות מוקדי הכאב המשותפים (הטקסונומיה המדויקת, לא tags הרחב) ואז
// לפי טריות — כדי שמאמרים ותיקים אך קרובים נושאית יקבלו קישורים נכנסים ולא
// ייחנקו לטובת החדשים בלבד. נופל חזרה ל-tags רק אם אין חפיפת pains בכלל
// (לדוגמה מאמר עם מוקד כאב אחד ייחודי).
export const RELATED_ARTICLES_QUERY = /* groq */ `
*[_type == "article" && coalesce(language, "he") == "he" && slug.current != $slug && contentRole != "legacy" && (
  count(pains[]->slug.current[@ in $painSlugs]) > 0 ||
  count(tags[@ in $tags]) > 0
)]
| order(count(pains[]->slug.current[@ in $painSlugs]) desc, count(tags[@ in $tags]) desc, coalesce(publishedAt, _createdAt) desc)[0...4]{
  _id,
  title,
  goldLine,
  slug,
  excerpt,
  publishedAt,
  mainImage{
    alt,
    asset->{
      url
    }
  }
}
`

// =======================
// Pain Hubs (מוקדי כאב)
// =======================

// עמוד כאב בודד — שולף אוטומטית את כל המאמרים שמצביעים אליו (article.pains)
export const PAIN_BY_SLUG_QUERY = /* groq */ `
*[_type == "pain" && slug.current == $slug && coalesce(publishedSite, "new") in ["new", "both"]][0]{
  _id,
  _updatedAt,
  contentUpdatedAt,
  title,
  goldLine,
  "slug": slug.current,
  definition,
  heroIntro,
  painPoints,
  body,
  aiCitation,
  aiContext,
  painKeywords,
  excerpt,
  seo,
  faqItems[]{ question, answer },
  cta{ heading, text, buttonLabel, buttonHref },
  "articles": *[_type == "article" && coalesce(language, "he") == "he" && references(^._id)]
    | order(coalesce(publishedAt, _createdAt) desc){
      _id,
      title,
      goldLine,
      "slug": slug.current,
      excerpt,
      publishedAt,
      insightPlacement,
      mainImage{ alt, asset->{ url } }
    }
}
`

// רשימת כל הכאבים (לאינדקס "מרכז המידע" ול-sitemap) + ספירת מאמרים לכל אחד
export const PAINS_LIST_QUERY = /* groq */ `
*[_type == "pain" && coalesce(publishedSite, "new") in ["new", "both"]]
| order(coalesce(order, 99) asc){
  _id,
  title,
  goldLine,
  "slug": slug.current,
  excerpt,
  "count": count(*[_type == "article" && coalesce(language, "he") == "he" && references(^._id)])
}
`

export const TOOLS_QUERY = /* groq */ `
*[_type == "landingPage" && defined(toolCategory) && coalesce(language, "he") == "he"]
| order(coalesce(toolOrder, 99) asc)
{
  _id,
  title,
  slug,
  toolCategory,
  toolTagline,
  externalUrl,
  internalToolPath,
  directToTool,
  "hasLanding": count(content) > 0,
  "imageUrl": mainImage.asset->url,
}
`

export const TOOLS_BY_LANGUAGE_QUERY = /* groq */ `
*[_type == "landingPage" && defined(toolCategory) && coalesce(language, "he") == $language]
| order(coalesce(toolOrder, 99) asc)
{
  _id,
  language,
  title,
  slug,
  toolCategory,
  toolTagline,
  externalUrl,
  internalToolPath,
  directToTool,
  "hasLanding": count(content) > 0,
  "hasQuestions": count(interactiveTool.questions) > 0,
  "imageUrl": mainImage.asset->url,
  "imageAlt": mainImage.alt,
}
`
