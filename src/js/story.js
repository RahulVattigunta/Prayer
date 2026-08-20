import { STORY } from '../content.js';
import { createCharacter } from './characters.js';
import { prefersReducedMotion } from './utils.js';

/**
 * Plays the conversation one beat at a time. Whoever is speaking leans
 * in and lights up; the other waits. At a fork the Next button gives way
 * to her two possible replies.
 */
export function initStory({ herSvg, himSvg, bubbleEl, castEl, choicesEl, nextButton, hintEl }) {
  const her = createCharacter(herSvg, 'her');
  const him = createCharacter(himSvg, 'him');
  const reduce = prefersReducedMotion();

  /** Beats queued ahead of the main thread by a choice. */
  let pending = [];
  let index = 0;
  let done = false;

  function speak({ who, mood, text }) {
    const speaker = who === 'her' ? her : him;
    speaker.setMood(mood);

    castEl.dataset.speaking = who;
    bubbleEl.dataset.who = who;

    // retrigger the bubble's entrance
    bubbleEl.classList.remove('show');
    void bubbleEl.offsetWidth;
    bubbleEl.textContent = text;
    bubbleEl.classList.add('show');
  }

  function offerChoices({ prompt, choices }) {
    bubbleEl.classList.remove('show');
    void bubbleEl.offsetWidth;
    bubbleEl.dataset.who = 'prompt';
    bubbleEl.textContent = prompt;
    bubbleEl.classList.add('show');

    castEl.dataset.speaking = 'none';
    her.setMood('neutral');
    him.setMood('soft');

    nextButton.hidden = true;
    choicesEl.hidden = false;
    choicesEl.replaceChildren();

    choices.forEach((choice) => {
      const button = document.createElement('button');
      button.className = 'press quiet story__choice';
      button.textContent = choice.label;
      button.addEventListener('click', () => {
        choicesEl.hidden = true;
        choicesEl.replaceChildren();
        nextButton.hidden = false;
        // her line now, his answer on the next tap
        pending = [choice.reply];
        speak(choice.say);
        updateHint();
      });
      choicesEl.appendChild(button);
    });

    updateHint();
  }

  function updateHint() {
    if (done) {
      hintEl.textContent = 'that was the whole conversation';
      return;
    }
    if (!choicesEl.hidden) {
      hintEl.textContent = 'pick one';
      return;
    }
    hintEl.textContent = 'tap to keep going';
  }

  function advance() {
    if (done) {
      // start the conversation over
      pending = [];
      index = 0;
      done = false;
      nextButton.textContent = 'Next';
      advance();
      return;
    }

    if (pending.length) {
      speak(pending.shift());
      updateHint();
      return;
    }

    if (index >= STORY.length) {
      done = true;
      nextButton.textContent = 'Read it again';
      her.setMood('beam');
      him.setMood('warm');
      updateHint();
      return;
    }

    const beat = STORY[index];
    index += 1;

    if (beat.choices) {
      offerChoices(beat);
      return;
    }

    speak(beat);
    updateHint();
  }

  nextButton.addEventListener('click', advance);

  // tapping the card itself advances too, as long as she isn't mid-choice
  castEl.addEventListener('click', () => {
    if (choicesEl.hidden && !done) advance();
  });

  // opening beat
  her.setMood('worried');
  him.setMood('soft');
  advance();

  if (reduce) bubbleEl.classList.add('show');
}
