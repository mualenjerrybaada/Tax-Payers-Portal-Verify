<<<<<<< HEAD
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
=======
# Tax Payers Portal Verify

A document verification platform that allows organizations to issue official documents with QR codes and enables the public to instantly verify whether a document is **valid**, **expired**, **revoked**, or **invalid**.

## Purpose

Tax and government documents are targets for fraud and misrepresentation. Tax Payers Portal Verify provides a transparent verification layer: issuers embed QR codes on documents, and anyone can scan them to receive an immediate, unambiguous authenticity result — no account required.

## Tech Stack

| Technology   | Version | Role                          |
| ------------ | ------- | ----------------------------- |
| Next.js      | 15      | React framework (App Router)  |
| React        | 19      | UI library                    |
| TypeScript   | 5       | Type-safe development         |
| Tailwind CSS | 4       | Styling and design system     |
| ESLint       | 9       | Linting                       |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or later
- npm (included with Node.js)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
>>>>>>> origin/main
```

## Project Structure

```
<<<<<<< HEAD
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
=======
├── docs/                 # Product and engineering documentation
├── public/               # Static assets
├── src/
│   ├── app/              # Pages, layouts, global styles
│   └── components/       # Reusable UI components
├── package.json
└── README.md
```

See [`docs/04-architecture.md`](docs/04-architecture.md) for detailed architecture notes.

## Documentation

| Document | Description |
| -------- | ----------- |
| [01-vision.md](docs/01-vision.md) | Product vision and principles |
| [02-product-requirements.md](docs/02-product-requirements.md) | Requirements by milestone |
| [03-ui-guide.md](docs/03-ui-guide.md) | Design system and UI standards |
| [04-architecture.md](docs/04-architecture.md) | Technical architecture |
| [05-development-log.md](docs/05-development-log.md) | Development progress log |

## Milestone Roadmap

### Milestone 1 — Foundation (Current)

- [x] Next.js project setup with TypeScript and Tailwind CSS
- [x] Professional landing page
- [x] Project documentation
- [x] README and development log

### Milestone 2 — Public Verification

- [ ] Verification page (`/verify/[id]`)
- [ ] QR code URL routing
- [ ] Four-status result display (valid, expired, revoked, invalid)
- [ ] Verification API endpoint
- [ ] Database integration

### Milestone 3 — Issuer Management

- [ ] Issuer authentication
- [ ] Document creation and lifecycle management
- [ ] QR code generation for issued documents
- [ ] Admin dashboard

### Milestone 4 — Platform & Scale

- [ ] Verification audit logging
- [ ] Public API for integrations
- [ ] Rate limiting and security hardening
- [ ] Multi-issuer support
- [ ] Production deployment pipeline
>>>>>>> origin/main

## License

Private — all rights reserved.
