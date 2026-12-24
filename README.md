# Portfolio

Software Engineer portfolio focused on backend architecture with Node.js, TypeScript, and Golang. Built with Next.js 16, Tailwind CSS v4, and shadcn/ui. Dual-language (EN/ES).

## Desing

The website use a Neon Green and Black color palette, you can change this in the globals.css file

## Tech Stack

| Layer                | Choice                  |
| -------------------- | ----------------------- |
| Framework            | Next.js 16 (App Router) |
| Styling              | Tailwind CSS v4         |
| UI Components        | shadcn/ui + custom      |
| Internationalization | next-intl               |
| Email                | React Email + Resend    |
| Animations           | Framer Motion           |
| Deployment           | Vercel                  |

## Quick Start

```bash
pnpm install
pnpm dev
```

Opens at [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command             | Action                                 |
| ------------------- | -------------------------------------- |
| `pnpm dev`          | Start dev server                       |
| `pnpm build`        | Production build                       |
| `pnpm start`        | Start production server                |
| `pnpm lint`         | Run ESLint                             |
| `pnpm typecheck`    | Run TypeScript type checking           |
| `pnpm update:deps`  | Update all dependencies to latest      |

## Project Structure

```
├── app/[locale]/       # Route segments per locale (en, es)
├── components/         # React components
│   ├── ui/             # shadcn/ui primitives
│   └── icons/          # SVG icon components
├── data/               # Profile, experience, skills, projects
├── i18n/               # Routing and locale detection config
├── messages/           # UI translations (en.json, es.json)
├── public/             # Static assets
└── proxy.ts            # Locale detection and redirect
```

## Internationalization

The site supports English and Spanish. Locale is detected from the browser or URL prefix (`/en`, `/es`).

- Translation files live in `messages/{locale}.json`
- Components use `useTranslations("namespace")` from next-intl
- The email template is currently server-side only and sends in Spanish

To add a new locale:

1. Create `messages/{locale}.json`
2. Add the locale to `i18n/routing.ts`
3. Add it to the locale switcher in `components/locale-switcher.tsx`

## Updating Experience

All timeline entries live in **`data/experience.ts`** as a single source of truth. Each entry holds both `es` and `en` text (position, period, description, achievements), plus company, location, modalities, technologies, and an optional `current: true` flag for the active role.

To add or edit a role, change only that entry — no IDs to renumber and no translation files to sync. `messages/{locale}.json` only contains UI labels for the section.

## Updating Dependencies

Run `pnpm update:deps` to bump all packages to their latest versions, then verify with:

```bash
pnpm typecheck && pnpm lint && pnpm build
```

## Contact

- GitHub: [fco-gt](https://github.com/fco-gt)
- LinkedIn: [Francisco Gutierrez](https://linkedin.com/in/fco-gt)
