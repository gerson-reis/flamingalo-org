# 🚀 Quick Start Guide - Flamingalo

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- Code editor (VSCode recommended)

## Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to directory
cd flamingalo

# Install dependencies
npm install
```

> **Windows:** a plain `git clone` works. Only commits from before December 2026 still contain the old WordPress copy (`flamingalo.org/`, whose filenames contain `?`); to check one of those out on Windows, first run `git config core.protectNTFS false` and `git sparse-checkout set --cone src public backup`.

## Development

```bash
# Start development server
npm run dev

# Open in browser
# http://localhost:4321
```

The server will automatically reload when you make changes to files.

## Project Structure

```
flamingalo/
├── src/
│   ├── components/
│   │   ├── 2025/ 2026/ 2027/   # One folder per edition: Header, Hero, InfoSection,
│   │   │                       #   SurvivalGuide, GetInvolved, Footer, Menu, ...
│   │   └── blog/               # Blog components
│   ├── constants/{year}/       # Per-edition social links
│   ├── content/blog/           # Blog posts (Markdown)
│   ├── i18n/                   # English and Portuguese strings
│   ├── layouts/                # Astro layouts
│   ├── pages/                  # /, /2025, /2026, /2027, blog, guide + pt/ twins
│   ├── styles/                 # Global styles
│   └── types/                  # TypeScript types
└── public/                     # Static files
```

## Main Commands

```bash
# Development
npm run dev          # Start dev server at localhost:4321

# Build
npm run build        # Generate production build

# Preview
npm run preview      # Preview local build

# Astro CLI
npm run astro        # Access Astro commands
```

## Editing Content

### Event Dates

Each edition's dates live in `src/i18n/index.ts` as `edition.dates.<year>`, in English (`en` block) and Portuguese (`pt` block). The hero and the first intro card both read them, so one edit updates both. The current edition is 2027.

Never change an older year's dates when the event moves on: they power the `/2025` and `/2026` archive pages. `EVENT_INFO` in the 2025/2026 constants isn't read by any component, so editing it changes nothing.

### Get Flickets Button

The pink "Get Flickets" button in the 2027 hero (homepage and `/2027`, both languages) opens the pre-flight form in a new tab. Buyers fill it in first and then receive the link to buy their flickets.

- Link: `FLICKETS_FORM_URL` in `src/constants/2027/flickets.ts` (one line).
- Button text and the note under it: `hero.getFlickets` and `hero.flicketsNote` in `src/i18n/index.ts` (`en` and `pt` blocks).
- To take the button down (sold out, form closed), delete the `<div className="highlight">` block in `src/components/2027/Hero.tsx`.

### Social Links

Edit `src/constants/2027/social-links.ts`. It holds one list per language, so change both:

```typescript
export const SOCIAL_LINKS: Record<Language, SocialLink[]> = {
  en: [
    { title: "Instagram", description: "Description...", buttonText: "Instagram", buttonUrl: "https://..." },
    // ...
  ],
  pt: [
    // the same cards, in Portuguese
  ],
};
```

### Styles

- **Colors**: Edit `src/styles/global.css`
- **Components**: Each component in `src/components/`

## Adding a New Component

1. Create the component file:

```typescript
// src/components/2027/MyComponent.tsx
import React from 'react';
import type { MyComponentProps } from '../../types';

export const MyComponent: React.FC<MyComponentProps> = ({ prop }) => {
  return <div>{prop}</div>;
};
```

2. Add the types:

```typescript
// src/types/index.ts
export interface MyComponentProps {
  prop: string;
}
```

3. Export it from the edition's index:

```typescript
// src/components/2027/index.ts
export { MyComponent } from './MyComponent';
```

4. Use in page:

```astro
---
// src/pages/index.astro
import { MyComponent } from '../components/2027';
---

<MyComponent client:load prop="value" />
```

## Modifying Styles

### Global

Edit `src/styles/global.css`:

```css
/* Add your classes */
.my-class {
  color: #e74c76;
}
```

### CSS Variables

```css
:root {
  --primary-color: #e74c76;
  --secondary-color: yellow;
}

.element {
  color: var(--primary-color);
}
```

## Working with Images

### Add New Image

1. Place image in `public/`
2. Reference in component:

```tsx
<img src="/my-image.jpg" alt="Description" />
```

### Optimization

Astro automatically optimizes images during build.

## Deployment

flamingalo.org deploys automatically from `main` through Cloudflare Pages (see [README.md](./README.md)), so the live site needs none of the commands below. They're alternatives for other hosts.

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

### Netlify

```bash
# Build
npm run build

# The dist/ directory will be deployed
```

### GitHub Pages

```bash
# Configure astro.config.mjs
export default defineConfig({
  site: 'https://username.github.io',
  base: '/flamingalo',
});

# Build and deploy
npm run build
# Push dist/ to gh-pages branch
```

## Troubleshooting

### Port in use

```bash
# Use another port
npm run dev -- --port 3000
```

### Cache issues

```bash
# Clear cache
rm -rf node_modules/.astro
npm run dev
```

### Build errors

```bash
# Clean everything and reinstall
rm -rf node_modules dist .astro
npm install
npm run build
```

## Recommended VSCode Extensions

When opening the project in VSCode, you'll be asked if you want to install recommended extensions. Install them for a better development experience:

- Astro
- Prettier
- ESLint
- Tailwind CSS IntelliSense
- EditorConfig

## Next Steps

1. ✅ Familiarize yourself with the project structure
2. ✅ Edit content in `constants/`
3. ✅ Customize styles in `global.css`
4. ✅ Add new components if needed
5. ✅ Test locally with `npm run dev`
6. ✅ Build with `npm run build`
7. ✅ Deploy to production

## Useful Resources

- [Astro Documentation](https://docs.astro.build)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## Getting Help

- Read [ARCHITECTURE.md](./ARCHITECTURE.md)
- Check [README.md](./README.md)
- GitHub Issues

## Tips

### Hot Reload

Astro automatically reloads:
- ✅ `.astro` components
- ✅ React components
- ✅ CSS styles
- ✅ Files in `public/`

### Performance

- Use `client:load` only when necessary
- Prefer Astro components for static content
- Optimize images before adding

### TypeScript

- Always define types for props
- Use `type` for type imports
- Enable strict mode in `tsconfig.json`

## Advanced Commands

```bash
# Astro check
npm run astro check

# Add integration
npm run astro add <integration>

# Project info
npm run astro info
```

Happy coding! 🚀
