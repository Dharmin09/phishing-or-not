# Phishing or Not?

**A game that teaches people to spot phishing emails and fake login pages.**

Players look at 10 made-up emails and sign-in pages and decide whether each one is real or a scam. After every answer, the warning signs (or the safe signs) are numbered right on the message. At the end, players get their score, their time, the lessons they missed, and five habits that stop most phishing.

The game is also a small **usable-security study**. It records how long each decision took and whether players checked where a button really goes before answering, to show which tricks fool people most.

> Every company, person, email address and link in this game is fictional. Nothing in the game is clickable, and the player's name and answers never leave their browser.

**Live demo:** https://dharmin09.github.io/phishing-or-not/

![Start screen of Phishing or Not?: a large heading, a first-name field and an illustration of an envelope caught on a fishing hook](docs/images/start.png)

| A phishing email with its warning signs numbered | Results: score, stats and lessons |
| --- | --- |
| ![A fake bank email with four numbered outlines on the subject, sender, greeting and button, and the explanations beside it](docs/images/clues.png) | ![The results screen with a score ring showing 8 out of 10, four stat cards and the lessons to remember](docs/images/results.png) |

## Team

| Person | Role |
| --- | --- |
| **Nikki Nalekar** | UX/UI design, content design, user research |
| **Dharmin Tank** | Development, scam scenarios, scoring and data |

## How it works

1. Players type their first name. Real companies greet you by name, so the real messages use it and the scams don't.
2. They look at each email or sign-in page, and can hover over (or tap) any button to see where it really leads.
3. They choose **Looks real** or **It's phishing** (or press **R** / **P** on a keyboard).
4. The game shows what gave it away: numbered outlines on the message, a matching explanation, and a one-line lesson.
5. After 10 messages they see a score ring, their stats, what to remember, and five habits that stop most phishing.

## Design decisions

- **Phishing = fishing.** The start screen shows an envelope caught on a hook, so the idea lands before anyone reads a word.
- **Colour is never the only signal.** Phishing is orange with a "!" and the word "phishing"; real is green with a ✓ and the word "real". All text passes WCAG AA contrast.
- **Real messages are part of the lesson.** Half the messages are genuine, so players learn what safe looks like, not just to distrust everything.
- **Teach the real skill.** Link destinations only show on hover or tap, the same way they do in a real inbox.
- **Clues are numbered on the message itself**, top to bottom, so each explanation points at the exact spot.
- **Works on phones and keyboards.** One column on small screens, R and P shortcuts on desktop, visible focus rings, and motion turned off for people who ask for less motion.

<img src="docs/images/phone.png" alt="The game on a phone: one column, with the email first and the answer buttons below it" width="280">

## Built with

Plain HTML, CSS and JavaScript, with no framework and no build step. To run it locally, download the repository and open `index.html` in a browser.

```
phishing-or-not/
├── index.html          the page: start, game and results screens
├── css/styles.css      all the styling
├── js/messages.js      the 10 messages, their clues and lessons
├── js/game.js          shuffle, scoring, results and data export
└── docs/images/        screenshots for this README
```

## Credits

Designed by Nikki Nalekar. Built by Dharmin Tank. Fonts: Space Grotesk and DM Sans, from Google Fonts.
