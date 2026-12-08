# Phishing or Not?

**A game that teaches people to spot phishing emails and fake login pages.**

Players look at 10 made-up emails and sign-in pages and decide whether each one is real or a scam. After every answer, the warning signs (or the safe signs) are numbered right on the message. At the end, players get their score, their time, the lessons they missed, and five habits that stop most phishing.

The game is also a small **usable-security study**. It records how long each decision took and whether players checked where a button really goes before answering, so we can see which tricks fool people most.

> Every company, person, email address and link in this game is fictional. Nothing in the game is clickable, and the player's name and answers never leave their browser.

**Live demo:** https://dharmin09.github.io/phishing-or-not/


---

## Team

| Person | Role | Owns |
| --- | --- | --- |
| **Nikki Nalekar** | UX/UI design, content design, user research | `css/styles.css`, the wording in `index.html`, the explanation cards, user testing |
| **Dharmin Tank** | Development, scam scenarios, scoring | `js/messages.js` (the 10 messages), `js/game.js` (game logic, results, data export) |

## What players do

1. Type their first name. Real companies greet you by name, so the real messages use it and the scams don't.
2. Look at each email or sign-in page. Hover over (or tap) any button to see where it really leads.
3. Choose **Looks real** or **It's phishing** (or press **R** / **P** on a keyboard).
4. See what gave it away: numbered outlines on the message plus a matching explanation and a one-line lesson.
5. After 10 messages, see the score ring, stats, what to remember and the five habits.

## Design decisions

- **Phishing = fishing.** The start screen shows an envelope caught on a hook, so the idea lands before anyone reads a word.
- **Colour is never the only signal.** Phishing is orange with a "!" and the word "phishing"; real is green with a ✓ and the word "real". All text passes WCAG AA contrast.
- **Real messages are part of the lesson.** Half the messages are genuine, so players learn what safe looks like, not just to distrust everything.
- **Teach the real skill.** Link destinations only show on hover or tap, the same way they do in a real inbox.
- **Clues are numbered on the message itself**, top to bottom, so the explanation points at the exact spot.
- **Works on phones and keyboards.** One column on small screens, R and P shortcuts on desktop, visible focus rings, and motion turned off for people who ask for less motion.

## Project structure

```
phishing-or-not/
├── index.html            the page: start, game and results screens
├── css/
│   └── styles.css        all the styling (colours are variables at the top)
├── js/
│   ├── messages.js       the 10 messages: content, clues and lessons
│   └── game.js           game logic: shuffle, scoring, results, CSV export
├── docs/
│   └── user-testing.md   how to run a test session
└── README.md
```

There's no build step, no framework and no install. It's plain HTML, CSS and JavaScript.

## Run it on your computer

1. Download or clone this repository.
2. Double-click `index.html`. It opens in your browser and works offline, apart from the Google Fonts.

## Put it online

### Option A: Netlify (easiest)

1. Go to app.netlify.com and sign in (a free account is fine).
2. Choose **Add new site → Deploy manually**.
3. Drag the whole `phishing-or-not` folder onto the page.
4. Netlify gives you a link. Under **Site configuration → Change site name**, pick something like `phishing-or-not-game`.

To update the site later, drag the folder in again. You can also connect the GitHub repository (**Add new site → Import an existing project**), and Netlify will update by itself every time you push. There's no build command, and the publish directory is the root folder.

### Option B: GitHub Pages

1. Create a new **public** repository on GitHub called `phishing-or-not`.
2. Upload all the files, keeping the folders (`css`, `js`, `docs`), and commit.
3. Go to **Settings → Pages**. Under **Source** choose **Deploy from a branch**, pick **main** and **/ (root)**, then **Save**.
4. After a minute or two the game is live at `https://<your-username>.github.io/phishing-or-not/`.

If a menu has moved, search for "Netlify deploy manually" or "GitHub Pages quickstart".

## How to add or change a message

All messages live in `js/messages.js`. Copy an existing object, give it a new `id`, and edit the text. The comment at the top of that file explains every field. A few rules keep the game fair:

- Keep it balanced: about half phishing, half real.
- Use made-up companies and domains only. Never copy a real brand's name, logo or website.
- Every message needs a `lesson` and 2 to 4 `clues`. Clue keys must match a part of the message (`from`, `subject`, `greeting`, `body`, `link`, `attachment` for emails; `url`, `page`, `fields` for sign-in pages).
- Write `{name}` to insert the player's first name. Only real messages should use it.

## How we work together

- **Split by file** so we rarely edit the same lines: Nikki works in `styles.css` and the text, Dharmin works in the `js/` files.
- Make changes on a **branch** (for example `nikki/results-screen` or `dharmin/new-messages`), then open a pull request.
- The other person reviews it, plays the game once on a laptop and once on a phone, and merges it.
- Before merging, check: no errors in the browser console, every message shows its clues, and the results table has 10 rows.

## User testing

See [`docs/user-testing.md`](docs/user-testing.md) for the script, what to watch for, and how to read the results. In short: after each session, press **Copy results for testing** and paste the rows into a shared Google Sheet. The export never includes the player's name.

## Ideas for the next version

- Text-message (SMS) and WhatsApp-style scams
- A "How sure are you?" slider after each answer, to compare confidence with accuracy
- A Hindi version
- A teacher mode that shows results for a whole class

## Credits

Designed by Nikki Nalekar. Built by Dharmin Tank. Fonts: Space Grotesk and DM Sans, from Google Fonts.
