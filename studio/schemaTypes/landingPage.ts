export default {
  name: 'landingPage',
  title: 'Landing Page / כלי',
  type: 'document',
  groups: [
    { name: 'content', title: 'תוכן הדף', default: true },
    { name: 'form', title: 'טופס וליד' },
    { name: 'tools', title: '🧰 הגדרות כלי (/tools)' },
    { name: 'seo', title: 'SEO & AEO' },
  ],
  fields: [
    {
      name: 'language',
      title: 'שפת הדף',
      type: 'string',
      group: 'content',
      initialValue: 'he',
      options: {
        list: [
          { title: 'עברית', value: 'he' },
          { title: 'English', value: 'en' },
        ],
      },
      description: 'דפים ללא ערך נחשבים לעברית. דפים באנגלית מופיעים תחת /en/guide/ ואינם נכנסים לרשימת הכלים בעברית.',
      validation: (Rule: any) => Rule.valid(['he', 'en']),
    },
    {
      name: 'translationOf',
      title: 'תרגום של הדף',
      type: 'reference',
      to: [{ type: 'landingPage' }],
      group: 'content',
      description: 'בגרסה האנגלית בחרו את דף הנחיתה המקורי בעברית. קישורי השפה בשני הכיוונים נוצרים אוטומטית.',
      options: { filter: 'coalesce(language, "he") == "he"' },
      hidden: ({ document }: any) => document?.language !== 'en',
    },
    {
      name: 'title',
      title: 'כותרת ראשית',
      type: 'string',
      group: 'content',
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'slug',
      title: 'כתובת הדף',
      type: 'slug',
      group: 'content',
      description: 'הכתובת של הדף באתר למשל human-os-guide חובה באנגלית וללא רווחים',
      options: {
        source: 'title',
        maxLength: 96,
        isUnique: async (slug: string, context: any) => {
          const { document, getClient } = context
          const client = getClient({ apiVersion: '2026-04-23' })
          const id = document?._id?.replace(/^drafts\./, '')
          const lang = document?.language || 'he'
          const count = await client.fetch(
            `count(*[_type == "landingPage" && slug.current == $slug && coalesce(language, "he") == $lang && !(_id in [$id, "drafts." + $id])])`,
            { slug, lang, id }
          )
          return count === 0
        },
      },
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'subtitle',
      title: 'תת כותרת',
      type: 'text',
      group: 'content',
    },
    {
      name: 'mainImage',
      title: 'תמונה ראשית',
      type: 'image',
      group: 'content',
      options: {
        hotspot: true
      },
      fields: [
        {
          name: 'alt',
          title: 'טקסט חלופי (Alt)',
          type: 'string',
          description: 'תיאור נגישות לתמונה',
        },
      ],
    },
    {
      name: 'bullets',
      title: 'נקודות',
      type: 'array',
      group: 'content',
      of: [{ type: 'string' }],
      description: 'הנקודות שמתארות את הכאב והפתרון'
    },
    {
      name: 'content',
      title: 'תוכן',
      type: 'array',
      group: 'content',
      of: [{
        type: 'block',
        styles: [
          { title: 'טקסט', value: 'normal' },
          { title: 'כותרת (H2)', value: 'h2' },
          { title: 'כותרת (H3)', value: 'h3' },
          { title: 'ציטוט', value: 'blockquote' },
        ],
      }]
    },
    {
      name: 'seoDescription',
      title: 'תקציר לשיתופים',
      type: 'text',
      group: 'content',
      rows: 3,
      description: 'הטקסט הקצר שיופיע כשישתפו את הקישור בוואטסאפ או בפייסבוק מומלץ עד 160 תווים'
    },

    // ── שאלות נפוצות (אופציונלי) ───────────────────────────
    {
      name: 'faqItems',
      title: 'שאלות נפוצות (FAQ)',
      type: 'array',
      group: 'content',
      description:
        'שאלות שיופיעו בתחתית דף הנחיתה ויקבלו Schema אוטומטי ב-Google (Rich Snippets). אופציונלי — אם ריק, לא יופיע.',
      of: [
        {
          name: 'qa',
          title: 'שאלה ותשובה',
          type: 'object',
          fields: [
            {
              name: 'question',
              title: 'שאלה',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'answer',
              title: 'תשובה',
              type: 'text',
              rows: 4,
              validation: (Rule: any) => Rule.required(),
            },
          ],
          preview: {
            select: { title: 'question' },
          },
        },
      ],
    },

    // ── טופס ──────────────────────────────────────────────
    {
      name: 'cta',
      title: 'טקסט כפתור',
      type: 'string',
      group: 'form',
      description: 'למשל שלח לי את המדריך עכשיו'
    },
    {
      name: 'trustText',
      title: 'טקסט הרגעה מתחת לכפתור',
      type: 'string',
      group: 'form',
      description: 'משפט קצר שמשדר ביטחון ללקוח',
      initialValue: 'הפרטים שלך בטוחים מבטיח לא לשלוח ספאם'
    },
    {
      name: 'newsletterConsent',
      title: 'הצגת שורת הסכמה לדיוור',
      type: 'boolean',
      group: 'form',
      description: 'האם להציג תיבת סימון להצטרפות לרשימת תפוצה',
      initialValue: true
    },
    {
      name: 'newsletterConsentText',
      title: 'טקסט הסכמה לדיוור',
      type: 'string',
      group: 'form',
      description: 'הטקסט שיופיע לצד תיבת הסימון',
      initialValue: 'אני מאשר לקבל תובנות וכלים שיעזרו לי להבין את השומר הפנימי שלי'
    },
    {
      name: 'leadMagnet',
      title: 'קובץ המדריך',
      type: 'file',
      group: 'form',
      description: 'העלה לכאן את קובץ המדריך שהגולש יקבל בדף התודה'
    },

    // ── כלים (/tools) ──────────────────────────────────────
    {
      name: 'toolCategory',
      title: 'קטגוריית כלי',
      type: 'string',
      group: 'tools',
      description: 'שיוך הכלי לדף /tools. השאר ריק אם זה רק דף נחיתה רגיל.',
      options: {
        list: [
          { title: '📖 מדריך', value: 'guide' },
          { title: '🧩 שאלון אבחון', value: 'quiz' },
          { title: '🎮 משחק', value: 'game' },
          { title: '🧭 כלי מעשי', value: 'interactive' },
        ],
        layout: 'radio',
      },
    },
    {
      name: 'toolTagline',
      title: 'תיאור קצר לכרטיס',
      type: 'string',
      group: 'tools',
      description: 'משפט אחד שמסביר מה הכלי עושה – מופיע בכרטיס בדף /tools.',
    },
    {
      name: 'externalUrl',
      title: 'קישור לכלי (אפליקציה חיצונית)',
      type: 'url',
      group: 'tools',
      description:
        'הקישור לכלי עצמו. אם לדף יש תוכן – הכרטיס ב-/tools יוביל קודם לדף הנחיתה, וכפתור ה-CTA בדף יפתח את הקישור הזה. אם אין תוכן – הכרטיס יפנה ישירות לכאן.',
    },
    {
      name: 'internalToolPath',
      title: 'כתובת של כלי פנימי באתר',
      type: 'string',
      group: 'tools',
      description:
        'לכלי שנבנה בתוך האתר. להתחיל ב־/ למשל /tools/parent-moment. כשיש כתובת כאן, הכרטיס בדף הכלים יפנה אליה.',
      validation: (Rule: any) =>
        Rule.custom((value: string | undefined) =>
          !value || value.startsWith('/') ? true : 'הכתובת חייבת להתחיל ב־/'
        ),
    },
    {
      name: 'directToTool',
      title: 'דילוג על דף הנחיתה (ישר לכלי)',
      type: 'boolean',
      group: 'tools',
      initialValue: false,
      description:
        'להשאיר כבוי כברירת מחדל. הדלקה תגרום לכרטיס ב-/tools לקפוץ ישירות לקישור החיצוני גם כשיש דף נחיתה.',
    },
    {
      name: 'toolOrder',
      title: 'סדר הצגה בדף הכלים',
      type: 'number',
      group: 'tools',
      description: '1 = ראשון. מספר נמוך = מופיע קודם.',
      initialValue: 10,
    },
    {
      name: 'interactiveTool',
      title: 'תוכן לכלי המעשי',
      type: 'object',
      group: 'tools',
      description: 'לכלים אינטראקטיביים ושאלונים מנוקדים בתוך האתר. כל הטקסט שמוצג לגולש נשלט מכאן.',
      fields: [
        {
          name: 'eyebrow',
          title: 'כותרת קטנה מעל הכלי',
          type: 'string',
        },
        {
          name: 'firstQuestion',
          title: 'שאלה ראשונה (לכלי דו-שלבי)',
          type: 'string',
        },
        {
          name: 'firstOptions',
          title: 'אפשרויות לשאלה הראשונה',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'interactiveOption',
              fields: [
                { name: 'key', title: 'מזהה פנימי באנגלית', type: 'string', validation: (Rule: any) => Rule.required() },
                { name: 'label', title: 'טקסט שמופיע לגולש', type: 'string', validation: (Rule: any) => Rule.required() },
              ],
              preview: { select: { title: 'label' } },
            },
          ],
        },
        {
          name: 'secondQuestion',
          title: 'שאלה שנייה (לכלי דו-שלבי)',
          type: 'string',
        },
        {
          name: 'secondOptions',
          title: 'אפשרויות לשאלה השנייה',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'interactiveResponseOption',
              fields: [
                { name: 'key', title: 'מזהה פנימי באנגלית', type: 'string', validation: (Rule: any) => Rule.required() },
                { name: 'label', title: 'טקסט שמופיע לגולש', type: 'string', validation: (Rule: any) => Rule.required() },
              ],
              preview: { select: { title: 'label' } },
            },
          ],
        },
        {
          name: 'questions',
          title: 'שאלות למבדק רב-שלבי (במקום 2 שאלות)',
          type: 'array',
          description: 'לשאלון אבחון עם ניקוד (למשל 5 שאלות). אם ממולא, הכלי הגנרי יציג שאלון מדורג לפי השאלות כאן.',
          of: [
            {
              type: 'object',
              name: 'quizQuestion',
              fields: [
                { name: 'prompt', title: 'נוסח השאלה', type: 'string', validation: (Rule: any) => Rule.required() },
                { name: 'focus', title: 'מיקוד השאלה (אופציונלי)', type: 'string' },
                {
                  name: 'options',
                  title: 'אפשרויות תשובה',
                  type: 'array',
                  of: [
                    {
                      type: 'object',
                      name: 'quizOption',
                      fields: [
                        { name: 'label', title: 'טקסט אפשרות', type: 'string', validation: (Rule: any) => Rule.required() },
                        { name: 'score', title: 'ניקוד (1-3)', type: 'number', validation: (Rule: any) => Rule.required() },
                        { name: 'level', title: 'מזהה רמה (אופציונלי)', type: 'string' },
                      ],
                      preview: { select: { title: 'label', subtitle: 'score' } },
                    },
                  ],
                },
              ],
              preview: { select: { title: 'prompt' } },
            },
          ],
        },
        {
          name: 'results',
          title: 'תוצאות הכלי / המבדק',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'interactiveResult',
              fields: [
                { name: 'key', title: 'מזהה תוצאה', type: 'string', validation: (Rule: any) => Rule.required() },
                { name: 'badge', title: 'תגית רמה (אופציונלי)', type: 'string' },
                { name: 'maxScore', title: 'ציון מקסימלי לרמה (למבדק מנוקד)', type: 'number' },
                { name: 'title', title: 'כותרת התוצאה', type: 'string', validation: (Rule: any) => Rule.required() },
                { name: 'text', title: 'הסבר קצר', type: 'text', rows: 3, validation: (Rule: any) => Rule.required() },
                { name: 'nextStep', title: 'צעד קטן לרגע הבא', type: 'text', rows: 3, validation: (Rule: any) => Rule.required() },
                { name: 'phrase', title: 'משפט שאפשר לומר', type: 'string', validation: (Rule: any) => Rule.required() },
                { name: 'whatsappTag', title: 'תגית להודעת וואטסאפ (אופציונלי)', type: 'string' },
              ],
              preview: { select: { title: 'title' } },
            },
          ],
        },
        {
          name: 'practicalExercise',
          title: 'תרגיל מעשי במסך התוצאה (אופציונלי)',
          type: 'object',
          fields: [
            { name: 'title', title: 'כותרת התרגיל', type: 'string' },
            {
              name: 'steps',
              title: 'שלבי התרגיל',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'exerciseStep',
                  fields: [
                    { name: 'title', title: 'כותרת צעד', type: 'string' },
                    { name: 'text', title: 'הסבר צעד', type: 'text', rows: 2 },
                  ],
                },
              ],
            },
            { name: 'vocabSwapTitle', title: 'כותרת טבלת החלפת שפה', type: 'string' },
            {
              name: 'vocabSwapRows',
              title: 'שורות החלפת שפה',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'vocabSwapRow',
                  fields: [
                    { name: 'labelSpeech', title: 'במקום שפת תיוג', type: 'string' },
                    { name: 'essenceSpeech', title: 'שפת מהות ומסוגלות', type: 'string' },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'whatsappMessagePrefix',
          title: 'פתיח הודעת וואטסאפ מהתוצאה',
          type: 'string',
        },
        {
          name: 'safetyTitle',
          title: 'כותרת הבהרה מקצועית',
          type: 'string',
        },
        {
          name: 'safetyText',
          title: 'טקסט הבהרה מקצועית',
          type: 'text',
          rows: 3,
        },
      ],
    },
    {
      name: 'parentConversationMap',
      title: 'מפת השיחה עם המתבגר',
      type: 'object',
      group: 'tools',
      description: 'המסלול האינטראקטיבי של המדריך. כל הטקסטים והתוצאות ניתנים לעריכה כאן.',
      fields: [
        { name: 'intro', title: 'פתיח למפה', type: 'text', rows: 3 },
        { name: 'situationQuestion', title: 'שאלת הסיטואציה', type: 'string' },
        { name: 'situations', title: 'סיטואציות', type: 'array', of: [{ type: 'object', name: 'conversationSituation', fields: [{ name: 'key', title: 'מזהה באנגלית', type: 'string' }, { name: 'label', title: 'תיאור לגולש', type: 'string' }] }] },
        { name: 'innerQuestion', title: 'שאלת מה שקורה בהורה', type: 'string' },
        { name: 'innerSignals', title: 'מה קורה בהורה', type: 'array', of: [{ type: 'object', name: 'parentInnerSignal', fields: [{ name: 'key', title: 'מזהה באנגלית', type: 'string' }, { name: 'label', title: 'תיאור לגולש', type: 'string' }] }] },
        { name: 'responseQuestion', title: 'שאלת התגובה', type: 'string' },
        { name: 'responses', title: 'תגובות ההורה', type: 'array', of: [{ type: 'object', name: 'parentConversationResponse', fields: [{ name: 'key', title: 'מזהה באנגלית', type: 'string' }, { name: 'label', title: 'תיאור לגולש', type: 'string' }] }] },
        { name: 'profiles', title: 'תוצאות המפה', type: 'array', of: [{ type: 'object', name: 'parentConversationProfile', fields: [{ name: 'key', title: 'מזהה שמתחבר ל"מה קורה בהורה"', type: 'string' }, { name: 'title', title: 'כותרת', type: 'string' }, { name: 'summary', title: 'מה המפה מראה', type: 'text', rows: 3 }, { name: 'blindSpot', title: 'מה קל לפספס', type: 'text', rows: 3 }, { name: 'move', title: 'הצעד הבא', type: 'text', rows: 3 }, { name: 'phrase', title: 'משפט שאפשר לומר', type: 'string' }, { name: 'objection', title: 'כשיש התנגדות', type: 'text', rows: 3 }] }] },
        { name: 'safetyTitle', title: 'כותרת הבהרה מקצועית', type: 'string' },
        { name: 'safetyText', title: 'טקסט הבהרה מקצועית', type: 'text', rows: 3 },
      ],
    },
    {
      name: 'seo',
      title: 'SEO Override',
      type: 'object',
      group: 'seo',
      options: { collapsible: true, collapsed: true },
      fields: [
        { name: 'title', title: 'Title Tag', type: 'string' },
        { name: 'description', title: 'Meta Description', type: 'text', rows: 2 },
      ],
    },
    { name: 'aiCitation', title: 'ציטוט AI (AEO)', type: 'text', rows: 2, group: 'seo' },
    { name: 'aiContext', title: 'הקשר נוסף ל-AI', type: 'text', rows: 3, group: 'seo' },
    { name: 'disambiguatingDescription', title: 'הבהרת תחום ל-AI', type: 'text', rows: 2, group: 'seo' },
    { name: 'painTags', title: 'תגיות כאב (לזחלנים ו-AI)', type: 'array', of: [{ type: 'string' }], group: 'seo' },
    { name: 'searchPhrases', title: 'שאילתות חיפוש', type: 'array', of: [{ type: 'string' }], group: 'seo' },
    { name: 'relatedToMethod', title: 'קשור לשיטת מ.ס.ע', type: 'boolean', initialValue: false, group: 'seo' },
    { name: 'contentUpdatedAt', title: 'תאריך עדכון תוכן', type: 'datetime', group: 'seo' },
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'toolCategory',
      language: 'language',
      media: 'mainImage',
    },
    prepare({ title, subtitle, language, media }: any) {
      const icons: Record<string, string> = { guide: '📖', quiz: '🧩', game: '🎮', interactive: '🧭' }
      const langBadge = language === 'en' ? '[EN] ' : ''
      return {
        title: `${langBadge}${title || ''}`,
        subtitle: subtitle ? `${icons[subtitle] ?? ''} ${subtitle}` : 'דף נחיתה',
        media,
      }
    },
  },
}
