# Portfolio OS

A desktop-inspired portfolio built with React and Vite. The project recreates an operating-system style interface with draggable windows for projects, notes, resume, Spotify, and a small terminal experience.

## Features

- Desktop-like portfolio layout
- Draggable window system with `react-rnd`
- Project showcase window
- Note window with code-style content rendering
- Resume and Spotify windows
- CLI window with custom demo commands
- Dock-style launcher icons for opening windows

## Tech Stack

- React
- Vite
- Sass
- react-rnd
- react-console-emulator
- react-syntax-highlighter

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Create a production build:

```bash
npm run build
```

4. Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/   Reusable UI like dock and navbar
  windows/      Window components such as Note, CLI, Spotify, Resume
  assets/       Static project data and assets
public/         Public icons, wallpaper, note content, and other files
```

## Available Windows

- `Github` for project cards
- `Note` for note/code style content
- `Resume` for embedded resume preview
- `Spotify` for playlist embed
- `CLI` for dummy terminal commands

## Notes

- `node_modules` and `dist` are ignored from git.
- If you want to deploy this project, build it first with `npm run build`.
- Update links, email, and personal content before publishing.

## Future Improvements

- Add window open/close animations
- Improve mobile responsiveness
- Add real content for mail, links, and calendar
- Optimize bundle size with code splitting
