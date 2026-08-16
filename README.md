# Maison Lumière

![App Preview](https://imgix.cosmicjs.com/fc3d5280-991b-11f1-840f-f3d6107fb5e0-autopilot-photo-1517248135467-4c7edcad34c4-1786848090010.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

An editorial, Michelin-starred restaurant website built with Next.js and Cosmic. Featuring a cinematic homepage, a category-grouped tasting menu, a locations directory, and a press/reviews page.

## Features

- 🍽️ Cinematic homepage with hero imagery, philosophy section, signature dishes, and reservation CTA
- 📋 Menu page grouping dishes by category in display order, with dietary badges and signature highlights
- 📍 Locations page with address, phone, email, Michelin stars, hours, and reservation links
- ⭐ Press page with pull quotes, reviewer, publication, rating, and link to full review
- 🎨 Refined editorial design — serif headings, muted warm palette, generous whitespace
- 📱 Fully responsive with strong SEO metadata on every page
- 🔒 Server-side Cosmic data fetching — credentials never reach the browser

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a812305d2b3d9de631ede63&clone_repository=6a812638d2b3d9de631edfdc)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a restaurant website with menu items (including images, pricing, and dietary info), menu categories, locations, and customer reviews.
>
> User instructions: A michelin star restaurant site with menu items grouped by category, hours, locations, and reservation info"

### Code Generation Prompt

> Build a Next.js application for a company website called "Tasty Creations". The content is managed in Cosmic CMS with the following object types: menu-categories, menu-items, locations, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An elegant fine-dining restaurant website for Maison Lumière / Lumière Comptoir. Pages: a cinematic homepage with hero imagery, signature dishes, and a reservation call-to-action; a menu page grouping Menu Items under their Menu Categories in display order, showing dish name, description, price, dietary info badges, and highlighting signature dishes; a locations page listing each Location with address, phone, email, Michelin stars, opening hours, reservation link and notes; and a press/reviews page featuring pull quotes, reviewer name, publication, rating, and link to the full review. Design should feel refined and editorial: generous whitespace, serif display headings, muted warm palette, large food photography, and fully responsive with strong SEO metadata.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — App Router, Server Components
- [Cosmic](https://www.cosmicjs.com) — headless CMS for all content
- [Tailwind CSS](https://tailwindcss.com/) — utility-first styling
- TypeScript — end-to-end type safety

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed
- A Cosmic account with this bucket's content

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up your environment variables (see below)
4. Run the development server:
   ```bash
   bun run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

```typescript
// Fetch menu categories sorted by display order
const categories = await cosmic.objects
  .find({ type: 'menu-categories' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch menu items with their linked category (depth 1)
const items = await cosmic.objects
  .find({ type: 'menu-items' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app reads directly from your Cosmic bucket's four object types — `menu-categories`, `menu-items`, `locations`, and `reviews` — using the [Cosmic SDK](https://www.cosmicjs.com/docs). All Cosmic requests happen server-side in Next.js Server Components, so your read/write keys are never exposed to the browser. Any content edits made in your Cosmic dashboard will appear on the next deploy or revalidation.

## Deployment Options

### Vercel
1. Push this repository to GitHub
2. Import the project into [Vercel](https://vercel.com/)
3. Add the environment variables listed above in the Vercel dashboard
4. Deploy

### Netlify
1. Push this repository to GitHub
2. Import the project into [Netlify](https://www.netlify.com/)
3. Set the build command to `bun run build` and publish directory to `.next`
4. Add the environment variables listed above in the Netlify dashboard
5. Deploy

<!-- README_END -->