# CODEBASE_MAP.md

# eBay-Integrated Storefront Project — Codebase Map

Last updated: 2026-06-25

## 1. Purpose

This file records the current project file structure and the purpose of each important folder or file.

It should reflect the real codebase, not future plans.

## 2. Codebase Structure

```txt
weby/
├── AGENTS.md                            # Codex project instructions and MVP boundaries
├── BLUEPRINT.md                         # Product vision, MVP scope, and long-term direction
├── CODEBASE_MAP.md                      # Current codebase structure and file purpose
├── DAILY_LOG.md                         # Dated session history and checkpoints
├── DEV_PROCESS.md                       # Development workflow and project rules
├── eslint.config.mjs                    # ESLint configuration
├── next.config.ts                       # Next.js configuration
├── package.json                         # Scripts, dependencies, and project metadata
├── pnpm-lock.yaml                       # Locked dependency versions
├── pnpm-workspace.yaml                  # pnpm workspace configuration
├── postcss.config.mjs                   # PostCSS/Tailwind processing configuration
├── public/                              # Static public assets served from the site root
│   ├── file.svg                         # Default static icon asset
│   ├── globe.svg                        # Default static icon asset
│   ├── next.svg                         # Default Next.js logo asset
│   ├── vercel.svg                       # Default Vercel logo asset
│   └── window.svg                       # Default static icon asset
├── README.md                            # Default project readme
├── src/                                 # Main application source code
│   ├── app/                             # Next.js App Router routes and app-level files
│   │   ├── about/                       # About page route
│   │   │   └── page.tsx                 # About page
│   │   ├── contact/                     # Contact page route
│   │   │   └── page.tsx                 # Contact page
│   │   ├── products/                    # Product detail routes
│   │   │   └── [slug]/                  # Dynamic mock product route by slug
│   │   │       └── page.tsx             # Static product detail page from mock data
│   │   ├── shop/                        # Shop page route
│   │   │   └── page.tsx                 # Static mock product grid page
│   │   ├── shipping-returns/            # Shipping and returns page route
│   │   │   └── page.tsx                 # Shipping and returns page
│   │   ├── favicon.ico                  # Site favicon
│   │   ├── globals.css                  # Global styles and Tailwind CSS
│   │   ├── layout.tsx                   # Root layout shared by all routes
│   │   └── page.tsx                     # Homepage route
│   ├── components/                      # Reusable UI components
│   │   ├── layout/                      # Layout-related components
│   │   │   ├── Footer.tsx               # Site footer component
│   │   │   └── Header.tsx               # Site header/navigation component
│   │   └── product/                     # Product-related components
│   │       ├── ProductCard.tsx          # Mock product card with detail-page link
│   │       └── ProductGrid.tsx          # Product grid component for product lists
│   ├── data/                            # Local MVP data
│   │   └── mock-products.ts             # Mock product data with slugs
│   ├── lib/                             # Shared helper functions and utilities
│   │   └── utils.ts                     # Price formatting and shared utilities
│   └── types/                           # Shared TypeScript types
│       └── product.ts                   # Product type used by mock data and UI
└── tsconfig.json                        # TypeScript configuration
```

## 3. Update Rule

Update this file whenever important files, folders, routes, components, data files, API files, or database files are added, removed, renamed, or meaningfully changed.

The map should stay short, factual, and based only on the current codebase.
