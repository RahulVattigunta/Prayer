/**
 * Everything written for Alyssa lives here, so the words can be
 * changed without touching any behaviour.
 */

/**
 * The story card, played out a line at a time.
 *
 * Beats are either a spoken line ({ who, mood, text }) or a fork
 * ({ prompt, choices }) where she picks what she says next. A fork's
 * branches each carry her line and his answer, then the story rejoins
 * the main thread — so the choice changes the conversation without
 * splitting it.
 */
export const STORY = [
  { who: 'her', mood: 'worried', text: "Ugh. It's tomorrow. The root canal." },
  { who: 'him', mood: 'soft', text: "I know. I've been thinking about it all day." },
  { who: 'her', mood: 'brave', text: "I'm fine. It's not a big deal." },
  { who: 'her', mood: 'sheepish', text: '...okay. It is a little bit of a deal.' },
  {
    prompt: 'What do you tell him?',
    choices: [
      {
        label: 'Admit the scary part',
        say: { who: 'her', mood: 'worried', text: 'What if it really hurts?' },
        reply: {
          who: 'him',
          mood: 'soft',
          text: "Then it hurts for an hour, and then it's over, and you get soup for dinner."
        }
      },
      {
        label: 'Play it cool',
        say: { who: 'her', mood: 'brave', text: "Honestly? I've had worse Tuesdays." },
        reply: {
          who: 'him',
          mood: 'warm',
          text: "You have. And you got through every one of them, which is sort of my point."
        }
      }
    ]
  },
  { who: 'him', mood: 'smile', text: "Also — I've been praying about it." },
  { who: 'her', mood: 'surprised', text: 'You have?' },
  { who: 'him', mood: 'warm', text: 'All day. By name. Yours.' },
  { who: 'her', mood: 'soft', text: '...that actually helps more than I expected it to.' },
  { who: 'him', mood: 'warm', text: "Good. That's the whole idea." },
  { who: 'her', mood: 'smile', text: 'Okay. Okay. I can do this.' },
  { who: 'him', mood: 'beam', text: 'Alyssa, you can absolutely do this.' },
  { who: 'her', mood: 'beam', text: 'Thank you. Really.' }
];

export const VERSES = [
  {
    text: 'Do not be anxious about anything, but in every situation, by prayer and petition, present your requests to God.',
    ref: 'Philippians 4:6'
  },
  { text: 'When I am afraid, I put my trust in you.', ref: 'Psalm 56:3' },
  {
    text: 'Peace I leave with you; my peace I give you. Do not let your hearts be troubled and do not be afraid.',
    ref: 'John 14:27'
  },
  { text: 'The Lord is close to the brokenhearted.', ref: 'Psalm 34:18' },
  { text: 'He heals the brokenhearted and binds up their wounds.', ref: 'Psalm 147:3' },
  { text: 'Cast all your anxiety on him because he cares for you.', ref: '1 Peter 5:7' }
];

/** One per pullable petal — six petals, six lines. */
export const TRUTHS = [
  'You are far braver than this day is asking you to be.',
  'Being a little scared and going anyway is the whole definition of courage.',
  'The world is genuinely warmer because you are the kind of person you are.',
  'Your smile is worth every bit of this — and it is coming back by tomorrow night.',
  'You are prayed for by name. Not vaguely. By name.',
  'This time tomorrow it is just a story you tell. Not a thing you are in.'
];

/**
 * Spelled-out counts, indexed by (number remaining - 1), so the hint
 * on the petal card reads like a sentence rather than a score.
 */
export const REMAINING_WORDS = ['one', 'two', 'three', 'four', 'five', 'six'];
