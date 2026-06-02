# THE STACK — School Edition (Website)

A whiteboard-style study system website for kids aged 10–13. Companion to *The Stack — School Edition* ebook.

## What's inside

**Main pages**
- `index.html` — Homepage
- `tracker.html` — Sticker tracker with badges (localStorage)
- `the-stack.html` — The big idea, plus Maya's water cycle example
- `comparison.html` — Quick reference: which method for which situation
- `written-essays.html` — 5 Ws + Why-Why-Why with worked examples
- `for-grownups.html` — Master list of parent activities and guidance

**Method cheatsheets**
- `test-first.html` — Method 1: Pretesting (Jamal's spelling test)
- `test-yourself.html` — Method 2: Active Recall (Olivia's Tudors)
- `space-it-out.html` — Method 3: Spaced Repetition (Caleb's French)
- `teach-a-teddy.html` — Method 4: Feynman (Sophie's photosynthesis)
- `memory-tricks.html` — Method 5: Mnemonics (Theo's planets)
- `reading-that-sticks.html` — Method 6: SQ3R (Aisha's Romans)
- `notes-that-work.html` — Method 7: Notes done right (Hannah's grade jump)

**Bonus**
- `split-page-notes.html` — Jim Kwik's Capture & Create (Liam's tectonic plates)

**Shared**
- `styles.css` — Single stylesheet for all pages

## How to use it

### Run it locally
Unzip the folder, open `index.html` in any web browser. That's it.

### Host it online
Drop the folder onto any static host:
- Netlify (drag and drop)
- GitHub Pages
- Cloudflare Pages
- Any subdirectory on your WordPress site
- Any web server

## Features

- **Whiteboard aesthetic** with sticker-style highlights
- **Mixed fonts** — Patrick Hand for headings, Caveat for handwritten accents, Nunito for body text
- **Sticker tracker** with 10 unlockable badges
- **Activities for grown-ups** on every method page, plus a master page
- **Worked examples** featuring kids aged Year 6–8
- **Brain hack boxes** with surprising facts about memory
- **Watch out boxes** flagging common mistakes
- **Quick check** quizzes with hidden answers (click to reveal)
- **Mobile responsive** — works on phones, tablets, and desktops

## Tracker features

- Log sessions with subject, method, time, flashcards made, and how it felt
- Streak counter (consecutive days)
- 10 sticker badges to unlock
- Session history with notes
- Export backup to JSON file
- Import backup from JSON file
- Clear all data option
- Everything saves locally to your browser (no signup, no account, no internet needed after first load)

## The 10 sticker badges

1. **First Step** 🌱 — log your first session
2. **Triple Threat** 🎯 — log 3 sessions
3. **Hot Streak** 🔥 — 3 days in a row
4. **Card Maker** 🃏 — make 10 flashcards
5. **Marathon** 🏃 — log 10 sessions
6. **Week Champion** 🏆 — 7 days in a row
7. **Variety Pack** 🎨 — try 5 different methods
8. **Mountain Climber** ⛰️ — log 25 sessions
9. **Card Master** 🎓 — make 50 flashcards
10. **Legend** 🌟 — 30-day streak

## Browser compatibility

Works in any modern browser (Chrome, Firefox, Safari, Edge). The tracker uses localStorage — make sure it's enabled (it is by default on all browsers).

## Credits

Designed and written to complement *The Stack — School Edition* ebook by Kelvin. Includes Jim Kwik's Capture & Create note-taking method (see jimkwik.com).

## NEW: My Notes & floating save widget

- **notes.html** — kid-friendly fill-in templates for all 6 note methods. Save, edit, delete, filter by subject.
- **Floating "My Stuff" widget** — on every page (bottom-right). Save backup, load backup, open tracker, open notes.
- **app.js** — shared widget script.
- **Tracker upgrades** — now includes a goal field, a Test First (pretest) score, and "what went well / what to improve" reflection fields, all in child-friendly language.
- Templates link directly from the relevant method pages.
- All data (sessions + stickers + notes) exports together in one backup file.
