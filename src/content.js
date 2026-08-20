/**
 * Everything written for Alyssa lives here, so the words can be
 * changed without touching any behaviour.
 */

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
  'Your smile is worth every bit of this — and it is coming back by dinner.',
  'You are prayed for by name. Not vaguely. By name.',
  'By tonight this is just a story you tell. Not a thing you are in.'
];

/**
 * Spelled-out counts, indexed by (number remaining - 1), so the hint
 * on the petal card reads like a sentence rather than a score.
 */
export const REMAINING_WORDS = ['one', 'two', 'three', 'four', 'five', 'six'];
