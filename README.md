# Angular Signal Forms – Examples

This repository contains examples for working with **Angular Signal Forms** — a modern approach to building reactive forms using Angular's built-in Signals API.

The goal is to demonstrate practical patterns for form handling without relying on `BehaviorSubject` or traditional reactive approaches, keeping the code simple, readable, and fully signal-driven.

## Tech Stack

- **Angular 21** – Standalone components, Signals
- **DaisyUI 5** – Component library built on top of Tailwind CSS
- **Tailwind CSS 4** – Utility-first CSS framework

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

Open your browser at `http://localhost:4200/`.

### Build for production

```bash
npm run build
```

Build artifacts are placed in the `dist/` directory.

### Run unit tests

```bash
npm test
```

## Project Structure

```
src/app/
├── components/
│   ├── header/       # Navbar with dark mode toggle
│   └── footer/       # Page footer
├── pages/
│   └── home/         # Home page
├── app.ts            # Root component
├── app.routes.ts     # Route definitions
└── app.config.ts     # Application configuration
```

## Features

- Dark mode toggle (header, top right)
- Routing with `router-outlet`
- Standalone components throughout
- Signal-based state management
