# Showcase Reel Studio 🎬

A personal showcase reel and video editing portfolio built with React + Vite + Tailwind. This repository contains the website and UI components used to present video editing work, tools, and contact info.

---

## 🚀 Quick Start

Requirements
- Node.js (16+ recommended)
- npm (or yarn/pnpm)

Optional (for updating Browserslist data):
- Bun (used by `update-browserslist-db` on some systems)

Install dependencies

```bash
# from repository root
npm install
```

Start development server

```bash
npm run dev
# Open http://localhost:8080
```

Build for production

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

Lint

```bash
npm run lint
```

---

## 🔧 Project details

- Framework: React 18
- Bundler: Vite
- Styling: Tailwind CSS
- Animation: Framer Motion
- UI utilities: Radix UI, lucide-react
- State & data: React Query (tanstack/react-query)

The dev server runs on port 8080 by default.

---

## 🧰 Important Notes & Maintenance

### Browserslist / caniuse-lite update
Vite prints a message when the Browserslist data (caniuse-lite) is outdated. To update:

Recommended (if you have Bun installed):

```bash
# install bun (if not installed)
curl -fsSL https://bun.sh/install | bash
# reload shell if necessary
source ~/.bash_profile
# update browserslist DB
npx update-browserslist-db@latest
```

If you can't or don't want to install Bun, `npx update-browserslist-db@latest` may still work in some environments, but it can invoke Bun internally in some setups. If you run into `bun: command not found`, install Bun (recommended) or run the command from a machine that has it available.

### Dev-only tooling removed
A development-only tagging plugin that was used during project scaffolding has been removed. The plugin references and dependency were removed from:
- `vite.config.ts` (import & plugin usage removed)
- `package.json` (dev dependency removed)

---

## ✅ Contributor Checklist

- Fork & branch from `main`
- Run `npm install` and `npm run dev` to test locally
- Keep changes focused and include screenshots for visual changes
- Remove dev-only tooling and metadata when appropriate (check `vite.config.ts` & `package.json`)
- Run `npm prune && npm dedupe` before pushing to keep the lockfile clean

---

## 🛠️ Troubleshooting

- "Missing script: dev": make sure you're running commands from the project root where `package.json` lives.
- Dev server runs but Browserslist warns: run the Browserslist update steps above.
- If a package seems to linger in `package-lock.json` after uninstalling it, delete `package-lock.json` and `node_modules/` and run `npm install` again.

---

## 📜 License

Add a license file to this repo (e.g., `LICENSE` with MIT) and update this README accordingly.

---
## Improvements
- Improved README clarity
- Better project explanation

## ✉️ Contact

Project author: Sandesh — contact details are in the site content (Contact section).

---

If you'd like, I can also:
- add a CONTRIBUTING.md with PR guidelines,
- add a proper open graph image to `public/` and reference it from `index.html`, or
- add a short README section describing the repository structure.

Tell me which of the above you'd like me to add next.
