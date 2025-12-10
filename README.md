# 🌐 MuniMatrix Website

A modern, high-performance website built with **[Astro](https://astro.build)**, **React 19**, and **TailwindCSS v4**, designed for speed, accessibility, and great developer experience.

---

## 🚀 Tech Stack

- **[Astro 5](https://astro.build)** — Static site generator for lightning-fast pages
- **[React 19](https://react.dev)** — Dynamic UI components
- **[TailwindCSS 4](https://tailwindcss.com/)** — Utility-first styling
- **[TypeScript 5](https://www.typescriptlang.org/)** — Strongly typed development
- **[ESLint + Prettier](https://eslint.org/)** — Consistent and clean code style
- **[Husky + Lint-Staged](https://typicode.github.io/husky/)** — Git hooks for pre-commit checks
- **[Sharp](https://sharp.pixelplumbing.com/)** — High-performance image optimization

---

## 📦 Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-org/munimatrix-website.git
cd munimatrix-website
```

### 2. Development & Code Quality

| Command         | Description                                                                                          |
| --------------- | ---------------------------------------------------------------------------------------------------- |
| `pnpm install`  | Install dependencies                                                                                 |
| `pnpm dev`      | Start the Astro development server on [http://localhost:4321](http://localhost:4321) (default port). |
| `pnpm build`    | Build the project for production. Outputs static files to the `dist/` directory.                     |
| `pnpm preview`  | Preview the production build locally.                                                                |
| `pnpm lint`     | Run ESLint to check for code style or syntax issues.                                                 |
| `pnpm lint:fix` | Automatically fix ESLint issues where possible.                                                      |
| `pnpm format`   | Format all project files using Prettier.                                                             |

> 🧩 **Tip:** Husky and Lint-Staged are configured to automatically run these checks before each commit.

---

## 🗂️ Project Structure

```
├── public/ # Static public assets (favicons, robots.txt, etc.)
├── src/ # Source code
│ ├── assets/ # Images, SVGs, fonts, and other media assets
│ ├── components/ # Reusable React & Astro components
│ ├── config/ # Site and app-level configuration files
│ ├── constants/ # Global constants and enums
│ ├── hooks/ # Custom React hooks
│ ├── layouts/ # Page and section layouts
│ ├── mockData/ # Temporary or sample data for development
│ ├── pages/ # Astro/React pages (mapped to routes)
│ ├── sections/ # Page-specific sections (Hero, About, Contact, etc.)
│ ├── styles/ # TailwindCSS and global style definitions
│ ├── types/ # TypeScript type definitions and interfaces
│ └── utils/ # Helper functions and utility modules
│
├── astro.config.mjs # Astro configuration
├── tsconfig.json # TypeScript configuration
├── package.json # Dependencies and scripts
└── README.md # Project documentation
```

---

## ♿ Accessibility

This project follows **WCAG 2.1** accessibility standards:

- Semantic HTML markup
- ARIA labels on interactive elements
- Keyboard navigation supported
- Color contrast tested

---

## 🔧 Environment Variables

Create a `.env` file in the **project root** to store environment-specific settings:

```bash
# Example .env file
PUBLIC_GA_TRACKING_ID=          # Google Analytics tracking ID
PUBLIC_SITE_URL=                # Base URL for the deployed site

```

---

## 📄 License

© 2025 Munimatrix, Inc.

---

### 🧭 Notes

- Uses **vanilla-cookieconsent** for GDPR compliance.
- Fully static output (`output: "static"`) for CDN deployment.

---
