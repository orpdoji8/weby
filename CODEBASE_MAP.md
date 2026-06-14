# CODEBASE_MAP.md

# eBay-Integrated Storefront Project — Codebase Map

Last updated: 2026-06-14

## 1. Purpose

This file records the current project file structure and the purpose of each important folder or file.

It should reflect the real codebase, not future plans.

## 2. Codebase Structure

```txt
weby/
├── BLUEPRINT.md              # Product vision, MVP scope, and long-term direction
├── CODEBASE_MAP.md           # Current codebase structure and file purpose
├── DAILY_LOG.md              # Dated session history and checkpoints
├── DEV_PROCESS.md            # Development workflow and project rules
├── eslint.config.mjs         # ESLint configuration
├── next-env.d.ts             # Next.js TypeScript environment declarations
├── next.config.ts            # Next.js configuration
├── node_modules/             # Installed dependencies; generated locally, not edited manually
├── package.json              # Scripts, dependencies, and project metadata
├── pnpm-lock.yaml            # Locked dependency versions
├── pnpm-workspace.yaml       # pnpm workspace configuration
├── postcss.config.mjs        # PostCSS/Tailwind processing configuration
├── public/                   # Static public assets served from the site root
├── README.md                 # Default project readme
├── src/                      # Main application source code
│   └── app/                  # Next.js App Router files
│       ├── favicon.ico       # Site favicon
│       ├── globals.css       # Global styles and Tailwind CSS
│       ├── layout.tsx        # Root layout shared by all routes
│       └── page.tsx          # Homepage route
└── tsconfig.json             # TypeScript configuration