# User testing guide

**Goal:** find out which phishing tricks fool people most, and whether checking where a button goes helps them decide correctly.

**Who runs it:** Nikki (moderator and note-taker), with Dharmin's help on setup.

## Plan

- **People:** 8 to 12 adults who use email and online banking. A mix of ages is ideal. Avoid people who work in cybersecurity.
- **Time:** about 10 minutes per person.
- **Where:** a quiet room, with the game open on a laptop. Optionally, run 3 people on a phone too.
- **Pilot first:** run the session with 1 person, fix anything confusing, then start the real tests.

## Before each session

- [ ] Open the game fresh (reload the page)
- [ ] Have the shared Google Sheet open in another tab
- [ ] Have a notes sheet ready with the participant number (P01, P02 and so on)

## What to say

> Thanks for helping. This is a short game about spotting scam emails. We're testing the game, not you, so there are no wrong answers. Please think out loud as you go: say what you're looking at and why you decide what you decide. I won't help during the game, because I want to see how it works on its own. You can stop at any time. Your name won't be recorded. Shall we start?

Ask them to type any first name they like on the start screen.

## While they play

- Don't help or hint. If they ask a question, reply with "What do you think?"
- If they go quiet, ask "What are you looking at right now?"
- Write down:
  - which part of each message they look at first
  - whether they hover over or tap buttons
  - moments of doubt ("hmm", going back and forth)
  - anything they say about the explanation cards

## After they finish

1. Press **Copy results for testing** and paste the rows into the Google Sheet. Add a column with their participant number.
2. Ask 3 quick questions:
   - "Which message was the hardest? Why?"
   - "Was anything in the game confusing?"
   - "Will you do anything differently when you check your email now?"
3. Write up your notes straight away, while you remember.

## Reading the results

Each row in the sheet is one decision, with these columns:

| Column | Meaning |
| --- | --- |
| `message_id` | which message it was (matches `id` in `js/messages.js`) |
| `truth` / `answer` | what it really was, and what the player said |
| `result` | right or wrong |
| `seconds` | how long they took to decide |
| `checked_button` | whether they looked at where the button goes (`n/a` if the message had no button) |

Useful things to work out:

- **Hardest messages:** for each `message_id`, the share of people who got it wrong.
- **Does checking help?** Compare accuracy when `checked_button` is `yes` vs `no`.
- **Fooled by the real ones?** Count how often real messages were called phishing. Too much distrust is a problem too.
- **Speed vs accuracy:** were quick answers more often wrong?

With 8 to 12 people these are early signs, not proof. Always pair a number with a quote or observation from your notes.

## Ethics

- Everyone takes part voluntarily and can stop at any time.
- No names are recorded. Use participant numbers.
- Everything in the game is fictional, so nobody is ever shown a real scam link.
