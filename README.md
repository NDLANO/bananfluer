# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Lisenser og kreditering

- Tekster: Johan Vikan / NDLA, CC BY-SA 4.0 (se `LICENSE-CONTENT.md`).
- Fluebilder: BioRender (se `LICENSE-CONTENT.md`).
- Kildekode: GPL-3.0 (se `LICENSE`).
- Oppstartsillustrasjon «Fluer og arv»: laget med KI i Lovable (OpenAI), CC BY-SA 4.0. Dekorativ, ikke en faglig framstilling av arvefordeling. Vises i ledig plass nederst før første kryss, og krediteres under «Opphav og lisens».

## Testing

`npm run test:e2e` kjører Playwright + axe: hovedflyten med bare tastatur, axe på alle sider, ingen eksterne nettverkskall og ingen vannrett rulling i 320 px. I sandkassen: `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e`.
