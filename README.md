## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org/) (strict mode)
- [Tailwind CSS 4](https://tailwindcss.com)
- [HeroUI](https://heroui.com)
- [next-intl](https://next-intl.dev)
- [Framer Motion](https://motion.dev)
- [ESLint](https://eslint.org) + [Prettier](https://prettier.io)

## Prerequisites

- Node.js >= 20
- pnpm (see below)

## pnpm

This project uses [pnpm](https://pnpm.io) (Performant NPM) as its package manager. It is faster
and more disk-efficient than npm or Yarn. If you don't have it installed, you
can enable it via corepack:

```bash
corepack enable pnpm
```

Or install it globally:

```bash
npm install -g pnpm
```

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Scripts

| Command            | Description                                |
| ------------------ | ------------------------------------------ |
| `pnpm dev`         | Start the development server               |
| `pnpm build`       | Create a production build                  |
| `pnpm start`       | Start the production server                |
| `pnpm lint`        | Run ESLint on all files                    |
| `pnpm lint-staged` | Run ESLint + Prettier on staged files only |

## Hooks

- **pre-commit**: runs `lint-staged` automatically before every commit.

## Contributing

1. Clone the repo.
2. Run `pnpm install` to install dependencies.
3. Create a new branch for your changes.
4. Make your changes and ensure `pnpm lint` passes.
5. Push and open a pull request.

Hooks are automatically installed via `husky` on `pnpm install`. The **pre-commit**
hook runs `lint-staged` (ESLint + Prettier) on staged files before every commit.
