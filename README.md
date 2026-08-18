# HomeSweetTea

Food and drink ordering interface built with Next.js App Router, Tailwind CSS v4, Prisma, React Query, and Zustand.

## Development

```bash
npm install
npx prisma generate
npm run dev
```

Useful checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Project structure

```text
app/                  Routes, layouts, API handlers, and global styles
components/layout/    Navbar and Footer
components/home/      Homepage sections
components/catalog/   Product and catalog UI
hooks/                Reusable React hooks
providers/            Application-wide providers
lib/data/             Static product and review data
lib/store/            Zustand stores
lib/                  Infrastructure and shared utilities
types/                Shared domain types
prisma/               Database schema and migrations
```

Shared visual patterns live in `app/globals.css`. Prefer semantic classes such as `page-container`, `section-container`, `ui-card`, `ui-input`, and `ui-button-primary` when adding UI, and use `cn` from `lib/utils` for conditional class names.
