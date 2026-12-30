# University social platform frontend

This Next.js App Router project uses TypeScript and npm. The Spring Boot API is a separate application in [backend](../backend/README.md). The starter page runs independently.

## Local development

Use Node.js 24 and npm 11. From this directory, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The starter requires no credentials or environment files. Keep private keys, database credentials and secrets out of client code and public environment variables.

## Checks

- `npm run lint` checks the source with ESLint.
- `npm run typecheck` generates route types and runs TypeScript without emitting JavaScript.
- `npm run build` creates the production build.
- `npm start` serves that build.

## Project conventions

- Use `src/app` for routing and layouts. The root layout wraps its children in the TanStack Query provider.
- Use the `@/` alias for imports from `src`. Tailwind CSS and shadcn/ui share the theme in `src/app/globals.css`. Use `npx shadcn add <component>` for new UI primitives.
- Use Zustand for shared client state when needed, React Hook Form with Zod for forms, Lucide for icons and Motion for animations.
- Keep authentication and authorization in Spring Boot. No API calls, messaging, encryption or call handling are implemented here yet.
