# Our Little Universe 💗

A responsive romantic birthday website built with Next.js, React, TypeScript, CSS and Framer Motion.

## Run locally
1. Install Node.js 20.9 or newer.
2. Open this folder in VS Code / terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Personalize before sharing
- Change `unlockPassword` in `src/components/UniverseExperience.tsx` (default: `forever`).
- Edit the `memories`, `reasons`, and `envelopes` arrays with your own stories.
- Replace the sample love letter and moon message with your own words.
- Add photos named `memory-1.jpg`, `memory-2.jpg`, and `memory-3.jpg` in `public/memories/`.
- Add your birthday video as `public/video/birthday-message.mp4`. Replace the video placeholder with `<video controls src="/video/birthday-message.mp4" />`.
- The music toggle is currently a visual control. To add audio, put your licensed/original audio in `public/audio/` and connect it to an `<audio>` element with play/pause controls.

## Important password note
The password is a client-side decorative gate, not secure authentication. It is visible in the JavaScript bundle. Do not use it to protect private or sensitive content.

## Project structure
```text
our-little-universe/
├── public/
│   ├── audio/
│   ├── memories/
│   └── video/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       └── UniverseExperience.tsx
├── .gitignore
├── next-env.d.ts
├── next.config.ts
├── package.json
├── README.md
└── tsconfig.json
```
