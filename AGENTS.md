# AGENTS.md

Cifrario Text is a one-time pad that can also be done by hand. It is a static app (Vite, React, TypeScript, Tailwind, shadcn on Base UI) built into a single HTML file. The README describes the method and the features.

## Commands

Needs Node 22.12+ in the 22 line, 24, or 26+.

    npm ci
    npm run dev
    npm test
    npm run lint
    npm run format
    npm run build
    npm run preview

Before committing, run `npm run format`, then `npm test`, `npm run lint` and `npm run build`.

`npm run deploy` publishes to the live site and `npm run release` writes the release files. Run them only when asked.

## Layout

    src/components          screens and composed components
    src/components/guide    the How it works sheet
    src/components/ui       stock shadcn components, never edited
    src/hooks               React state, one hook per file
    src/lib                 pad, randomness, generator and other logic
    public                  manifest, icons and service worker
    scripts                 release script

## How to work

- Change only what was asked for. Ask if something is unclear or grows complex.
- When asked for an opinion ("Wdyt?", "let's discuss"), give it and wait for a go-ahead. Push back on what does not make sense.
- Never force push without asking.

## Code

- Clean, readable, lean code for a human reviewer. No abbreviations in names.
- No comments unless something is hard to understand.
- kebab-case file names. Import from `src` with `@/`.
- Prettier settings are in `.prettierrc.json`.
- Use shadcn components only (preset bdKQpI5w). Compose them or pass classes. Add one with `npx shadcn@4.24.1 add <name>`.
- The `desktop` breakpoint (860px) is defined in `src/index.css` and repeated in `src/hooks/use-is-desktop.ts`. Keep them equal.

## Rules that must hold

- **Nothing is stored.** No localStorage, sessionStorage, IndexedDB or cookies, not even for the theme.
- **Nothing is sent.** The built page has `connect-src 'none'`. Keep it. The service worker caches only the app's own files.
- **Secure randomness only.** Keys and passwords come from `crypto.getRandomValues` through `pickRandomIndex`, never `Math.random`.
- **The format is fixed.** Three-digit ASCII codes, cipher = text − key (mod 10), and a checksum that is the sum of the 3-digit groups (mod 1000). People keep keys and ciphers on paper, so a change would break them.
- **One file.** The build inlines everything, and the downloaded file must work when opened from disk.
- **Secrets hide** when the page goes to the background.

## UI wording

- Say "text" in the app and README; code uses `plaintext`.
- Name the key before the cipher, in the UI and in the README.
- No contractions in app text. Possessives are fine.

## Easy to miss

- Component tests find elements by their accessible names, so renaming a label can break them.
- A new file in `public` that must work offline goes in the list in `public/service-worker.js`.
- A new CSS-only dependency goes in `stylePackages` in `license-notice.ts`.
- The charset declaration must stay within the first 1024 bytes of the built page.
- How it works and the README explain the same method. Update both.
- Retake `docs/screenshot.png` (from `npm run preview`) when the Encrypt tab changes, and `docs/ascii-table.png` when the table changes.
- Check visual changes on mobile (390px) and desktop (1280px), in both themes.

## Settled decisions

Do not change these without being asked.

- Copy uses `execCommand('copy')` with no fallback, and the app does not clear the clipboard.
- Printable ASCII, tabs and line breaks only. No Unicode support.
- Decrypt ignores only spaces, line breaks and dashes.
- The checksum stays a plain sum.
- The decrypted text is hidden by default. No "Copy all" and no Print button.
- Lower Lighthouse scores caused by the single file and `connect-src 'none'` are accepted.

## Commits

- Conventional Commits: feat, fix, refactor, docs, style, build, chore.
- One feature per commit.
- No co-author lines for AI tools and no session links.
- Never commit tokens, handoff notes or bundles.
