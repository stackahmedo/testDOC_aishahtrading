# Aishah Trading Automation

A bilingual (English / Japanese) business document automation and office management platform built with a React + Vite frontend and a Rust (`axum` + `askama` + `rusqlite`) backend.

## Features

- **Dashboard**: Overview of document metrics, recent activity, and quick navigation.
- **Document Creation & History**: Create, track, update status, and manage business documents (invoices, quotations, receipts, and related records).
- **Customer & Product Management**: Maintain customer directories and product catalogs.
- **Import & Export**: Import records and download exported datasets.
- **Reports**: Sales, customer, and document analytics.
- **User Management & Settings**: Manage user accounts, company profile settings, and language preferences (`EN` / `JA`).

## Tech Stack

### Frontend
- **React 18** + **TypeScript**
- **Vite 6** + **Tailwind CSS 4**
- **React Router 7**
- **Radix UI**, **Lucide Icons**, **Recharts**

### Backend (`rust-app/`)
- **Axum 0.8** (HTTP server & routing)
- **Askama 0.12** (Server-side HTML templates)
- **SQLite** via **rusqlite 0.32** (bundled)
- **Tokio** & **tower-http**

## Project Structure

```text
.
├── src/
│   ├── app/
│   │   ├── components/     # Shared layouts and UI primitives
│   │   ├── pages/          # Application pages (Dashboard, Documents, Customers, Products, etc.)
│   │   ├── App.tsx
│   │   └── routes.tsx
│   ├── styles/             # Global and theme stylesheets
│   └── main.tsx
├── rust-app/
│   ├── src/
│   │   ├── main.rs         # Axum router, handlers, and server entrypoint
│   │   ├── db.rs           # SQLite database initialization and queries
│   │   ├── models.rs       # Domain models
│   │   └── i18n.rs         # English / Japanese translations
│   ├── templates/          # Askama HTML templates
│   └── static/             # Static CSS assets
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **Rust** toolchain (`cargo`, `rustc`) for the `rust-app/` server

### Frontend (React + Vite)

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

### Backend (Rust)

```bash
cd rust-app
cargo run
```

The Rust server binds to `http://127.0.0.1:3000`.
