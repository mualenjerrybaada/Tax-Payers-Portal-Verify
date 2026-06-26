# Tax Payers Portal

A document verification platform that allows organizations to issue trusted documents with QR codes and enables the public to scan and verify whether a document is **valid**, **expired**, **revoked**, or **invalid**.

## Purpose

Tax Payers Portal Verify gives issuing organizations a reliable way to distribute official documents while giving taxpayers, businesses, and the general public instant confidence in what they receive. This repository contains the public-facing verification experience and project documentation for the platform.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js](https://nextjs.org) 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Runtime | React 19 |
| Tooling | ESLint, npm |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Other commands

```bash
npm run build   # Production build
npm run start   # Start production server
npm run lint    # Run ESLint
```

## Project Structure

```
src/
  app/              # Next.js App Router pages and layouts
  components/       # Reusable UI and layout components
    home/           # Home page sections
    layout/         # Site header and footer
  lib/              # Shared constants and utilities
docs/               # Product and engineering documentation
```

## Milestone Roadmap

| Phase | Focus | Status |
|-------|-------|--------|
| **1 — Foundation** | Project setup, home page, documentation | Complete |
| **2 — Verification UI** | Cloned verification page at `/verify/demo` | Complete |
| **3A — Dynamic Route** | `/v/[documentId]` mock-data verification route | Complete |
| **3 — Issuance** | Document creation, QR generation, organization registry | Planned |
| **4 — Administration** | Admin dashboard, document lifecycle management | Planned |
| **5 — Platform** | Authentication, database, API layer, deployment | Planned |

### Verification Routes

| Route | Description |
|-------|-------------|
| `/verify/demo` | Static demo showing a valid document |
| `/v/[documentId]` | Dynamic verification via mock data (e.g. `/v/TTAM226001548`) |

## Documentation

Detailed product and engineering docs live in the [`docs/`](./docs/) folder:

- [01 — Vision](./docs/01-vision.md)
- [02 — Product Requirements](./docs/02-product-requirements.md)
- [03 — UI Guide](./docs/03-ui-guide.md)
- [04 — Architecture](./docs/04-architecture.md)
- [05 — Development Log](./docs/05-development-log.md)

## License

Private — all rights reserved.
