# Stockroom — Inventory Manager

**[Live demo](https://stockroom-inventory-seb.stunningnarwhal6.chatgpt.site)** · [UX case study (PDF)](docs/Stockroom_UX_Case_Study.pdf)

A responsive inventory management portfolio project for a fictional small retail business. The goal is to make stock shortages easy to identify and routine product updates quick to complete.

![Inventory dashboard: catalogue, summary cards and stock status](docs/screenshots/dashboard.jpg)

## Features

- Inventory dashboard: total products, available units, low/out-of-stock count and estimated stock value.
- Search by product, SKU or category; filter by category and stock status; sort (also on small screens) and paginate.
- Add, edit and delete products with validation, unique SKUs and a deletion confirmation.
- Stock insights: category breakdown and reorder queue.
- Export filtered records to CSV and review recent changes.
- Responsive catalogue (desktop table, compact product cards at smaller widths), keyboard-accessible controls and native modal dialogs.

## Technology

React, TypeScript, Vite, CSS, Fetch API, Node.js HTTP server, browser LocalStorage and Node's built-in test runner.

## Run locally

Prerequisites: Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. By default, the app loads a seed dataset through an HTTP request to `public/api/products.json`. The published static demo stores edits in your browser, not on a shared server. Use **Reset demo data** to restore the seed catalogue.

### Run against the optional REST API

Open two terminals in the project folder:

```bash
# Terminal 1
npm run api
```

```bash
# Terminal 2 (macOS / Linux)
VITE_API_MODE=server npm run dev
```

For Windows PowerShell, use `$env:VITE_API_MODE="server"; npm run dev`.

The Vite dev server proxies API requests to port 3001. The local server implements create, read, update, delete and reset operations, validates inputs, and prevents duplicate SKUs. It holds data in memory: restarting the API resets changes. It is an educational service, not a production-ready database.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | List products |
| GET | /api/products/:id | Retrieve one product |
| POST | /api/products | Create product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| POST | /api/products/reset | Restore sample data |

## Architecture

```text
src/
  App.tsx        Views, state, filters, product forms
  api.ts         Fetch requests and demo persistence
  types.ts       Typed models, stock status and formatters
  icons.tsx      Consistent interface icons
  style.css      Responsive layout and design tokens
api/
  server.mjs     Optional local REST API
public/api/
  products.json  Fictional seed data
tests/
  api.test.mjs   REST API integration checks
docs/
  case-study.md  UX case study
  figma/         Import-ready design boards
  screenshots/   Captures from the working application
```

```text
React UI -> API adapter -> HTTP REST API (server mode)
                        -> static JSON + localStorage (demo mode)
```

## Verify

```bash
npm test
npm run build
npm run preview
```

The API test checks listing, creation, duplicate SKU rejection, invalid stock rejection, updating, deletion and reset. TypeScript type-checking runs before the production build. See [QA notes](docs/QA.md) for browser checks.

## Design case study

The [case study](docs/case-study.md) documents the problem, assumed user needs, wireframes, design decisions and testing limitations.

![Add product form](docs/screenshots/add-product.jpg)

![Stock insights and reorder queue](docs/screenshots/insights.jpg)

The editable SVG design boards in [docs/figma](docs/figma/) are intended for import into Figma. The project was not designed from documented real-user interviews, and the case study does not claim usability research results. The live React demo is the interactive prototype.

## Authorship and next steps

Self-directed learning project by Sebastián Vargas Tole, built with AI assistance. The products and business are fictional, and the design has not been tested with real users.

Next steps: database-backed API, stock movement history, interface tests and a usability test with small-business staff.
