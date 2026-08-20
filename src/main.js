import './styles/main.css';

import { initPaperGrain } from './js/paper.js';
import { initPetals } from './js/petals.js';
import { initDeck } from './js/deck.js';
import { initStory } from './js/story.js';
import { initVerses } from './js/verses.js';
import { initPeony } from './js/peony.js';
import { initBreathe } from './js/breathe.js';
import { initCandles } from './js/candles.js';
import { initHeart } from './js/heart.js';

const $ = (selector) => document.querySelector(selector);

initPaperGrain();
initPetals($('#petals'));

const deck = initDeck({
  cards: [...document.querySelectorAll('[data-card]')],
  prevButton: $('#prev'),
  nextButton: $('#next'),
  budsContainer: $('#buds')
});

// breaking the seal opens the card
$('#seal').addEventListener('click', () => deck.go(1));

initStory({
  herSvg: $('#charHer'),
  himSvg: $('#charHim'),
  bubbleEl: $('#storyBubble'),
  castEl: $('#storyCast'),
  choicesEl: $('#storyChoices'),
  nextButton: $('#storyNext'),
  hintEl: $('#storyHint')
});

initVerses({
  textEl: $('#verse'),
  refEl: $('#verseRef'),
  hintEl: $('#verseHint'),
  button: $('#nextVerse')
});

initPeony({
  svg: $('#peony'),
  saidEl: $('#said'),
  hintEl: $('#petalHint')
});

initBreathe({
  svg: $('#breathBloom'),
  wordEl: $('#breathWord'),
  button: $('#breathBtn')
});

initCandles({
  row: $('#candleRow'),
  tallyEl: $('#tally'),
  button: $('#lightBtn')
});

initHeart({
  button: $('#heart'),
  hintEl: $('#heartHint')
});
