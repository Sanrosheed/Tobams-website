## Overview

This project is a single-page corporate website designed to showcase Tobams Group’s services, training programs, academy offerings, and strategic initiatives through a clean, accessible, and responsive user interface.

## Links

Live Demo: https://tobams-website.vercel.app/  
Figma Design: https://www.figma.com/design/wuqCLkK1feTgB6xxSRRwZu/Frontend-Intern-Assessment?node-id=0-1&p=f&t=qxnAKp4Ael8QtLYz-0

## Features

- Responsive navigation with mobile hamburger menu
- Hero sections with overlays and call-to-action buttons
- Training and development showcase sections
- Learning management system section
- Management development program section
- Reusable, data-driven components
- Optimized images using Next.js Image
- Tailwind CSS v4 theming
- Type-safe development with TypeScript

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- React
- Next Font Optimization

## Installation & Setup

### 1. Clone the repository

git clone https://github.com/Sanrosheed/Tobams-website
cd tobams-website

```bash
npm install
```

or

```bash
yarn
```

---

## Run Development Server

```bash
npm run dev
```

Visit:

```bash
http://localhost:3000
```

---

## Build for Production

```bash
npm run build
```

Start production server:

```bash
npm run start
```

## Tailwind Theme

Custom theme tokens are configured using Tailwind v4 CSS-first configuration:

```css
@theme {
  --color-primary: #571244;
  --color-primary-darker: #2c0922;
  --color-primary-lighter: #8f6182;
  --color-secondary: #5712441a;
  --color-light: #ddd0da;
  --color-custom-red: #ef4353;
  --color-header-text: #151515;
  --color-custom-text: #696969;
}
```

Example usage:

```tsx
className = "bg-primary text-white";
```

---

## Fonts

This project uses Google Fonts via Next.js font optimization.
Current primary font:

- Nunito Sans

Configured in:

```tsx
app / layout.tsx;
```

---

## Responsive Design

The website is built mobile-first and optimized for:

- Mobile
- Tablet
- Desktop

## Future Improvements

Potential enhancements:

- CMS integration
- Blog/resources section
- Animation with Framer Motion
- Form integrations
- SEO enhancements
- Dark mode support
