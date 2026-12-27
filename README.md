# Cifrario Text

Encrypt your text, even by hand.

Cifrario Text turns a text into two lists of digits, a key and a cipher, using a [one-time pad](https://en.wikipedia.org/wiki/One-time_pad). You need both to get the text back, so it suits passwords and recovery codes: store the two apart. The method is simple enough to do with pen and paper.

Everything runs in your browser. Your text, key and cipher are never sent or saved.

![The Encrypt tab with a key and cipher](docs/screenshot.png)

## How it works

### Encrypt by hand

1. Write each character of the text as its 3-digit ASCII code: `H` is `072`.
2. Get one random digit (0–9) for each of those digits. This is the key. The “Generate a key only” link on the app's Encrypt tab, shown until there are results, can make them for you.
3. Subtract the key from the text digit by digit, adding 10 when the result is below zero. This is the cipher.

Example with the text `Hi!`:

|        | `H` | `i` | `!` |
| ------ | --- | --- | --- |
| Text   | 072 | 105 | 033 |
| Key    | 105 | 936 | 482 |
| Cipher | 977 | 279 | 651 |

The first digit of `i` is 1 − 9, which is below zero, so work out 11 − 9 = 2.

The app takes the key digits from the browser's secure random generator (`crypto.getRandomValues`). It accepts printable ASCII, tabs and line breaks, and turns curly quotes, long dashes, ellipses and special spaces into their ASCII forms.

### Decrypt by hand

1. Add the key and the cipher digit by digit, and keep only the last digit of each sum: 2 + 9 = 11, so keep 1.
2. Split the result into groups of 3 and look up each group in the table below.

|        | `H` | `i` | `!` |
| ------ | --- | --- | --- |
| Key    | 105 | 936 | 482 |
| Cipher | 977 | 279 | 651 |
| Text   | 072 | 105 | 033 |

### Checksums

The key and the cipher each have a checksum: add up their 3-digit groups and keep the last three digits. For the cipher above, 977 + 279 + 651 = 1907, so the checksum is `907`. The key's is `523`.

Checksums are optional when decrypting. They catch any single wrong digit, but not swapped groups.

### Character codes

This is the table under How it works in the app. It is the standard ASCII table, so you can find it anywhere on the internet.

![ASCII codes and their characters](docs/ascii-table.png)

## Using it offline

- **Single file:** the Download button saves the whole app as one HTML file. Open it in a browser; it needs no connection.
- **Home screen:** a hosted copy can be added to a phone's home screen. After the first visit it also works offline.

To host it, upload the whole `dist` folder. The offline home screen app needs HTTPS.

## Keeping it safe

- Losing either the key or the cipher means losing the text.
- Use each key only once, and never make up its digits yourself.
- Store the key and the cipher apart.
- The length of the cipher shows how long the text is.
- After encrypting by hand, destroy your working notes.
- After pasting, copy something else to replace the clipboard. Clipboard history may still keep it.

## Development

Needs Node 22.12 or later in the 22 line, 24, or 26 and later.

    npm install
    npm run dev
    npm test
    npm run lint
    npm run format
    npm run build
    npm run preview

Built with React, TypeScript, Vite and Tailwind, using stock shadcn components on Base UI, preset bdKQpI5w. Add more with `npx shadcn@latest add <name>` and leave `src/components/ui` unedited.

    src/components   screens and composed components
    src/hooks        React state
    src/lib          pad, randomness, generator and theme logic

## Deploying

Publish the site with [Surge](https://surge.sh), installed once with `npm install -g surge`:

    npm run deploy

## Releases

Attach both files from the `release` folder to each GitHub release:

    npm run release

To verify a download, put both files in one folder and run:

    sha256sum -c cifrario-text-*.html.sha256

## License

[Apache 2.0](LICENSE). If you share the app or a modified version, keep the [NOTICE](NOTICE).
