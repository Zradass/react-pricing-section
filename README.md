# Pricing Section Component

A clean, modern, and responsive pricing cards component built with **React**, **TypeScript**, and **Tailwind CSS**. Features interactive billing period toggles (Monthly / Yearly) and built-in support for Light and Dark themes.

<div align="center">
  <img src="Pricing%20Section/src/screenshots/dark-theme.png" width="49%" alt="Dark theme pricing section" />
  <img src="Pricing%20Section/src/screenshots/light-theme.png" width="49%" alt="Light theme pricing section" />
</div>

## ✨ Features

- **Light & Dark Themes:** Easily switch between `'light'` and `'dark'` color modes.
- **Billing Toggle:** Interactive Monthly / Yearly billing switcher with discount badge (`Yearly save 35%`).
- **Centralized Data:** All pricing plans, prices, descriptions, and features are stored in a single TypeScript file for effortless editing.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports.
- **Type-Safe:** Built with TypeScript for reliable props and data structures.

## 🛠 Tech Stack

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)

## 🚀 Getting Started

1. Clone the repository:

   ```bash
   git clone [https://github.com/Zradass/react-pricing-section.git](https://github.com/Zradass/react-pricing-section.git)
   cd react-pricing-section
   ```
2. Install dependencies and start the dev server: 
   ```bash
   npm install
   npm run dev
   ```

## 🎨 Theme Management

In `App.tsx` (lines 7–9), the theme is typed with `Theme` and controlled via `ThemeComponent`:
```typescript
type Theme = 'light' | 'dark';
const ThemeComponent: Theme = 'light';
```
Change `light` to `dark` in ThemeComponent to switch the color mode across the component.

## 🗂️ Pricing Data
All plan data (titles, prices, billing periods, descriptions, and features) is centralized in `Pricing Section/src/data/plans.ts`. Edit that file to customize or add pricing plans without changing the UI components.
