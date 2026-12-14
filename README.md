# Tejash Kumar — Developer Portfolio

A modular, motion-driven software engineering portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

## Easy Customization Guide

All content is decoupled from UI components inside `src/data/`:

- **Add a new project:** Open `src/data/projects.ts` and append a new object to the `projects` array. The grid, category filters, and architecture modal update automatically.
- **Edit your profile & contact info:** Update `src/data/profile.ts` (email, LinkedIn, headline, availability).
- **Update skills:** Add or edit entries in `src/data/skills.ts`.
- **Type safety:** All data structures are defined in `src/types/portfolio.ts`.
