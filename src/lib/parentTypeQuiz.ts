export type QuizLanguage = 'he' | 'en'
export const quizGuide = { he: '/guide/parent-type-quiz', en: '/en/guide/parent-type-quiz' }
export const quizPath = { he: '/tools/parent-type-quiz', en: '/en/tools/parent-type-quiz' }
export const quizTools = { he: '/tools', en: '/en/tools' }

const profiles = [
  { emoji: '🕊️', he: ['ההורה המגן', 'כשקשה, אני נכנס לפעולה', 'הילד יודע שיש מי שיתייצב לצדו. כשאתה נכנס לפעולה מהר, כדאי לבדוק אם הוא זקוק לעזרה שלך עכשיו או שיש חלק שהוא רוצה לנסות בעצמו.', 'מה הילד צריך שאעשה עכשיו, ומה אני יכול להשאיר בידיים שלו?'], en: ['The Protective Parent', 'When things get hard, I step in', 'Your child knows someone will show up for them. When you move quickly to help, check whether they need you to step in or there is a part they would like to handle themselves.', 'What help does my child need right now, and what can I leave in their hands?'] },
  { emoji: '🦉', he: ['ההורה המנתח', 'קודם אני רוצה להבין מה קרה', 'אתה מצליח לעשות סדר גם כשיש הרבה רעש מסביב. אם הילד בדיוק משתף במה שכאב לו, אפשר להראות ששמעת אותו לפני שאתה מברר פרטים.', 'מה הילד כבר אמר שאני יכול להגיב אליו לפני שאשאל את השאלה הבאה?'], en: ['The Analytical Parent', 'First, I want to understand what happened', 'You can make sense of things when emotions are running high. If your child has just told you what hurt, let them know you heard them before you ask for more details.', 'What has my child already told me that I can respond to before I ask another question?'] },
  { emoji: '🦌', he: ['ההורה הרגיש', 'אני מרגיש מהר מה עובר על הילד שלי', 'אתה קולט פרטים קטנים שעוזרים לילד להרגיש שרואים אותו. לפעמים האכזבה שלו מקשה עליך להציב גבול שחשוב לך. אפשר להכיר באכזבה שלו ולהישאר עם ההחלטה.', 'איזה גבול חשוב לי גם אם לילד קשה לקבל אותו כרגע?'], en: ['The Sensitive Parent', 'I quickly pick up on what my child is feeling', 'You notice small things that help your child feel seen. Sometimes their disappointment makes it hard to hold a limit that matters to you. You can acknowledge how they feel and stick with your decision.', 'What limit matters to me even if my child is upset about it right now?'] },
  { emoji: '🐻', he: ['ההורה היציב', 'אני נשאר כאן גם כשהבית סוער', 'אתה מצליח להישאר קרוב ולתת לרוחות להירגע. לפעמים הילד צריך לשמוע ממך משפט אחד כדי שידע שהשקט שלך משאיר לו מקום לדבר.', 'מה אני יכול לומר עכשיו כדי שהילד ידע שאני פנוי לשמוע אותו?'], en: ['The Steady Parent', 'I stay close when things get tense', 'You can stay present and give the moment time to settle. Sometimes your child needs to hear a few words from you to know you are ready to listen.', 'What could I say now so my child knows I am here to listen?'] },
]

const scenes = [
  { keys: [0, 1, 2, 3], he: ['הילד זורק את התיק בכניסה, אומר ״שנאתי את היום הזה״ וסוגר את דלת החדר.', 'אני דופק על הדלת ומנסה לדבר איתו מיד', 'אני מחכה שיירגע ואז ניגש אליו', 'אני מרגיש שהוא מרחיק אותי וזה קצת פוגע בי', 'אני מציע לו משהו לאכול כדי לחזור לשגרה'], en: ['Your child drops their school bag, says “I hated today” and shuts their bedroom door.', 'I knock and try to talk right away', 'I wait until they have calmed down, then check in', 'I feel a little hurt that they don’t want to tell me what happened', 'I offer them something to eat to get back into the usual routine'] },
  { keys: [1, 2, 0, 3], he: ['באמצע ויכוח הילד צועק ״אתה תמיד צועק עליי! אני שונא אותך!״', 'אני מסביר למה אני לא חושב שזה תיאור הוגן של מה שקרה', 'זה פוגע בי, ואני שומר את זה לעצמי', 'אני אומר מיד שבבית שלנו לא מדברים ככה', 'אני עוצר ואומר שנחזור לדבר כשנירגע'], en: ['In the middle of an argument, your child yells, “You always yell at me! I hate you!”', 'I explain why I think that is an unfair way to describe what happened', 'It hurts, and I keep that to myself', 'I immediately tell them we do not speak to each other that way', 'I pause and say we can talk when we have both calmed down'] },
  { keys: [3, 0, 2, 1], he: ['הילד חוזר מבית הספר שקט מהרגיל. כשאתה שואל מה קרה, הוא אומר ״אין לי כוח לדבר״ והולך לחדר.', 'אני נשאר קרוב ואומר לו שאני כאן', 'אני מנסה לפתוח שיחה ושואל מה קרה', 'אני נותן לו מרחב, אבל מרגיש חסר אונים', 'אני מנסה לברר בנפרד מה קרה בבית הספר'], en: ['Your child comes home from school unusually quiet. When you ask what happened, they say “I don’t feel like talking” and go to their room.', 'I stay nearby and tell them I am here', 'I try to start a conversation and ask what happened', 'I give them space and feel helpless', 'I try to find out separately what happened at school'] },
  { keys: [0, 1, 2, 3], he: ['שמעת משהו נשבר. כשנכנסת לחדר, ראית את הילד עומד ליד הכוס שנפלה.', 'אני מעיר מיד על חוסר הזהירות', 'אני שואל מה קרה לפני שאני מגיב', 'אני כועס בפנים ומתקשה להחליט איך להגיב', 'אני מטפל בשברים ואז מדבר איתו בשקט'], en: ['You hear something break. When you walk into the room, your child is standing next to a cup they dropped.', 'I immediately tell them they should have been more careful', 'I ask what happened before I respond', 'I feel angry and am unsure how to respond', 'I deal with the broken glass and then speak calmly'] },
  { keys: [2, 1, 0, 3], he: ['אחרי יום עמוס, בדיוק כשסוף סוף התיישבת, הילד מבקש שתבוא לראות משהו שהוא הכין.', 'אני מנסה לתת לו תשומת לב גם כשקשה לי', 'אני אומר שעכשיו אין לי רגע פנוי ומסביר למה', 'קשה לי להגיד לא ואז אני מתרגז על עצמי', 'אני מציע לו משהו אחר לעשות עד שאוכל להתפנות'], en: ['After a long day, just as you finally sit down, your child asks you to come see something they made.', 'I try to give them my attention even though I am worn out', 'I tell them I cannot right now and explain why', 'I struggle to say no and then get annoyed with myself', 'I suggest something to do until I am free'] },
]

export const quizCopy = {
  he: {
    title: 'איזה הורה אתה ברגע הקשה?',
    description: 'חמש סצנות מהבית שיעזרו לך לזהות איך אתה מגיב כשהמתח עולה עם הילד שלך.',
    intro: 'בכל סצנה בחרו את התגובה שהכי דומה למה שקורה אצלכם בבית ברגע של מתח. בסוף תקבלו תיאור קצר ושאלה לרגע הבא.',
    start: 'מתחילים', question: 'שאלה', of: 'מתוך', tools: 'כלים ומדריכים',
    prompt: 'שאלה לפעם הבאה', result: 'התוצאה לפי התשובות שלך',
    followUp: 'רוצה להבין מה קורה לך רגע לפני התגובה?',
    followUpText: 'אפשר להביא לשיחת היכרות רגע אחד מהבית ולבדוק יחד מה קרה בו. מפגשי האימון עם יוסי מתקיימים בזום ונמשכים 60 דקות.',
    contact: 'לדבר עם יוסי בוואטסאפ', message: 'היי יוסי, עשיתי את שאלון ההורות. אשמח לדבר על מה שעלה לי.',
    share: 'העתקת התוצאה', copied: 'התוצאה הועתקה.', copyError: 'לא הצלחנו להעתיק. אפשר לסמן ולהעתיק את הטקסט מהמסך.',
    shared: 'התוצאה שקיבלתי בשאלון של מצפן הלב', retry: 'התחלה מחדש',
    abstract: 'שאלון הורות להתבוננות בדפוסי תגובה בזמן מתח. בוחרים תגובה בחמישה מצבים מהבית ומקבלים תיאור של נטייה ושאלה ליישום.',
    context: 'כלי להתבוננות אחרי אירוע עבור הורים, במסגרת שלב המיפוי בשיטת מ.ס.ע של יוסי מדלסי. התוצאה מבוססת על בחירות בשאלון.',
    keywords: ['תגובות הורים בזמן לחץ', 'דפוסי הורות', 'ריבים עם ילדים'],
  },
  en: {
    title: 'How do you react when things get tense with your child?',
    description: 'A five-question quiz for parents. Notice how you tend to respond under pressure and take one question into the next moment at home.',
    intro: 'For each of the five scenes, choose the response that sounds most like you in a tense moment at home. At the end, you’ll get a short profile and one question to take with you.',
    start: 'Start the quiz', question: 'Question', of: 'of', tools: 'Tools & Guides',
    prompt: 'A question for next time', result: 'Your result based on your answers',
    followUp: 'Want to understand what happens just before you react?',
    followUpText: 'Bring one moment from home to an introductory call and look at what happened together. Coaching sessions with Yossi take place on Zoom and last 60 minutes.',
    contact: 'Message Yossi on WhatsApp', message: 'Hi Yossi, I took the parenting quiz and would like to talk about what came up for me.',
    share: 'Copy your result', copied: 'Result copied.', copyError: 'We couldn’t copy the result. You can select and copy the text on screen.',
    shared: 'My result from the Heart Compass parenting quiz', retry: 'Start again',
    abstract: 'A reflective parenting quiz with five familiar scenes. Choose a response in each and get a profile of your tendencies and a question to consider next time.',
    context: 'A reflection tool for parents to use after a difficult moment, aligned with the mapping stage of Yossi Medalsi’s Heart Compass coaching method.',
    keywords: ['parenting under pressure', 'parenting reactions', 'arguments with children'],
  },
}

export function localizedQuiz(language: QuizLanguage) {
  return {
    ...quizCopy[language],
    questions: scenes.map(({ keys, [language]: [text, ...answers] }) => ({
      text, options: answers.map((label, index) => ({label, profile: keys[index]})),
    })),
    profiles: profiles.map(({ emoji, [language]: [title, quote, description, tip] }) => ({
      emoji, title, quote, description, tip,
    })),
  }
}
