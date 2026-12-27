# Cifrario Text

Encrypt and decrypt your text, even by hand.

Try it: [cifrariotext.surge.sh](https://cifrariotext.surge.sh/)

Cifrario Text uses a [one-time pad](https://en.wikipedia.org/wiki/One-time_pad) to split your text into a key and cipher. It is ideal for passwords and recovery codes. Store the key and cipher separately, and combine them when you need your text back, either in the app or with pen and paper.

**Everything runs on your device. Nothing you enter is saved or sent anywhere.**

![The Encrypt tab with a key and cipher](docs/screenshot.png)

## How it works

See [How it works](https://cifrariotext.surge.sh/#how-it-works) in the app for the steps to encrypt and decrypt by hand (with an example), the ASCII table, and tips for keeping your text safe.

## Using it offline

- **Single file:** the Download button saves the whole app as one HTML file. Open it in a browser; it needs no connection.
- **Home screen:** a hosted copy can be added to a phone's home screen. After the first visit it also works offline.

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
