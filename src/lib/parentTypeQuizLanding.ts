const paragraphs = [
  'You ask your child how school went. They say “Fine” and head straight to their room. You find yourself asking another question through the door. Later, when things have settled, you wonder why it felt so urgent to get an answer right then.',
  'One answer won’t tell you much. Across five different situations, you may recognise something you do repeatedly: step in right away, try to make sense of what happened, feel what your child feels, or give the moment time to settle.',
  'What can your result help you notice?',
  'The quiz looks at four ways parents tend to respond. Each comes with a strength and a place where it helps to check what your child needs.',
  'The dove steps in to protect. Being ready to help is a strength. The question is when your child could take a step on their own.',
  'The owl takes time to understand what happened. Making sense of a situation helps. Sometimes your child first needs to hear that you understood how they felt.',
  'The deer notices what their child is feeling. That sensitivity helps a child feel seen. It can also be hard to hold a limit when your child is disappointed.',
  'The bear stays steady when things get tense. That can help your child settle. They might also need to hear that you are there and ready to listen.',
  'How do I take the quiz?',
  'Answer for a normal, busy day at home. Pick the first response that feels familiar. At the end, read the question in your result and think of one recent moment when it would have helped you decide what to do.',
  'If you keep recognising the same reaction, bring one moment from home to an introductory call with Yossi. In parent coaching, you can explore what makes that response feel so urgent and what you want to be able to choose next time.',
]

export const parentTypeQuizLandingEn = {
  title: 'The Parenting Reactions Quiz',
  subtitle: 'When your child shuts the door or asks for something just as you’ve run out of energy, what do you do first? Five scenes from everyday family life help you see what you tend to do and what to look for next time.',
  seoDescription: 'What do you do when tension rises with your child? Explore four common responses and find out what to expect from the five-question Heart Compass quiz.',
  content: paragraphs.map((text, index) => ({
    _type: 'block', _key: `quiz-en-${index}`, style: [2, 8].includes(index) ? 'h2' : 'normal',
    markDefs: [],
    children: [{_type: 'span', _key: `quiz-en-span-${index}`, text, marks: []}],
  })),
  bullets: [
    'Spot one response that comes up when things get tense',
    'See what that response gives your child and what it can miss',
    'Take one question into the next difficult moment at home',
  ],
  cta: 'Continue to the quiz',
  newsletterConsentText: 'I agree to receive resources, updates and workshop invitations by email and WhatsApp, including an invitation to join a WhatsApp group.',
  trustText: 'Fill in the form to open the quiz. Your result will appear after the fifth question.',
  faqItems: [
    {question: 'What will I get at the end?', answer: 'You’ll get one of four profiles based on your answers, with a strength, something to watch for and a question to consider next time.'},
    {question: 'What if I react differently in different situations?', answer: 'Answer based on what usually happens at home. If two profiles feel familiar, you can look at when each response shows up.'},
    {question: 'When should I use what I learn?', answer: 'Think back to a recent conversation and look for the moment when your usual reaction kicked in. Choose one thing you want to notice next time, such as the urge to fix it before your child has finished speaking.'},
    {question: 'How do I access the quiz?', answer: 'Enter your name, mobile number and email, and agree to receive updates. Then choose one response in each of the five scenes. The result appears on screen as soon as you finish.'},
  ],
}
