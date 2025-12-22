# Shopify Liquid / Theme Style Guide

*A practical, opinionated approach to building Shopify themes with Liquid*

## Table of Contents

1. [General Principles](#general-principles)
1. [Theme Structure](#theme-structure)
1. [Boilerplate Skeleton](#boilerplate-skeleton)
1. [Liquid & Coding Style](#liquid--coding-style)
1. [Sections & Blocks](#sections--blocks)
1. [Snippets & Reuse](#snippets--reuse)
1. [Assets (CSS/JS)](#assets-cssjs)
1. [Settings & Configuration](#settings--configuration)
1. [Performance](#performance)
1. [Accessibility](#accessibility)
1. [Localization](#localization)
1. [Documentation](#documentation)

---

## General Principles

- Treat the theme as a product: stable, versioned, and reusable across stores.
- Keep Liquid templates thin; move complex logic into snippets and JSON settings where possible.
- Prefer configuration over duplication: use settings, blocks, and snippets to enable reuse.
- Favor readability and predictable structure over clever Liquid tricks.

---

## Theme Structure

Use a consistent, modern theme structure (Online Store 2.0 style):

- `layout/` – main theme layout(s) and alternate layouts.
- `templates/` – top-level templates (e.g., `index`, `product`, `collection`).
- `sections/` – flexible, reusable sections that can be added to templates.
- `snippets/` – small, reusable fragments included from templates/sections.
- `assets/` – CSS, JS, images, fonts.
- `config/` – theme settings and presets.
- `locales/` – translation files.

Keep a single source of truth for shared UI pieces (e.g., header, footer, buttons) and reference them from templates.

---

## Boilerplate Skeleton

A minimal theme skeleton is provided in `shopify-liquid/boilerplate`. Use it as a starting point for new themes.

High-level structure:

```text
boilerplate/
├── layout/
│   └── theme.liquid
├── templates/
│   └── index.liquid
├── sections/
│   ├── header.liquid
│   └── footer.liquid
├── snippets/
│   ├── button.liquid
│   └── product-card.liquid
├── assets/
│   ├── theme.css
│   └── theme.js
├── config/
│   └── settings_schema.json
└── locales/
    └── en.default.json
```

These files contain very small, generic examples intended as a structural reference only. When creating real themes, replace them with your own implementation and design.

---

## Liquid & Coding Style

- Use clear, descriptive names for variables and snippets.
- Prefer `{% assign %}` followed by filters over deeply nested filter chains.
- Avoid complex, deeply nested conditionals; extract repeated patterns into snippets.
- Keep logic related to money, dates, and formatting in a consistent set of helpers/snippets.
- Comment intent, not obvious implementation details.

---

## Sections & Blocks

- Design sections to be flexible: configurable headings, content, and visibility.
- Use blocks for repeatable content (e.g., cards, features) instead of duplicating markup.
- Keep section schemas small and focused; avoid overwhelming merchants with too many settings.
- Use consistent naming for section IDs and settings keys across the theme.

---

## Snippets & Reuse

- Create snippets for:
  - Common UI elements (buttons, badges, icons).
  - Product cards, price displays, and media blocks.
  - Repeated logic (e.g., sale badges, inventory messaging).
- Avoid deeply nested snippet includes; keep call chains understandable.

---

## Assets (CSS/JS)

- Keep CSS organized (BEM or utility-first—but be consistent).
- Namespaces theme-specific classes to avoid conflicts with apps or third-party embeds.
- Use small, focused JS modules; avoid global variables when possible.
- Prefer progressive enhancement: the theme should remain usable with JS disabled where feasible.

---

## Settings & Configuration

- Group settings logically (colors, typography, header, footer, product, cart).
- Use clear labels and help text in `settings_schema.json` so merchants understand the impact of changes.
- Provide sensible defaults that look good without configuration.
- Avoid exposing low-level technical details as settings.

---

## Performance

- Minimize blocking CSS and JS; load only what is needed per template/section.
- Reuse snippets and sections instead of duplicating large blocks of markup.
- Optimize images (sizes and formats) and leverage Shopify’s image filters.

---

## Accessibility

- Use semantic HTML elements and ARIA attributes where appropriate.
- Ensure sufficient color contrast for text and key UI elements.
- Provide focus styles for interactive components.
- Use descriptive alt text for images where meaningful.

---

## Localization

- Put all merchant-facing copy into locale JSON files instead of hard-coding strings.
- Use keys that are stable and descriptive.
- Ensure new sections and snippets support translations.

---

## Documentation

- Keep a short `README` for each theme describing:
  - Purpose and target use cases.
  - Setup and customization steps.
  - Notable sections/snippets and how to use them.
- Update documentation with new sections or settings.
