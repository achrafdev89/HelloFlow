<div align="center">
  <img src="public/favicon.svg" alt="HelloFlow logo" width="72" />
  <h1>HelloFlow WMS</h1>
  <p><strong>Every pallet. Every location. Every movement.</strong></p>
  <p>Enterprise-style warehouse management portfolio application</p>
  <p><a href="https://achrafdev89.github.io/HelloFlow/"><strong>Live interactive demo</strong></a> · <a href="#quick-start--recruiter-demo-no-database-or-accounts">Run locally</a> · <a href="docs/demo.mp4">Watch the demo</a> · <a href="docs/wms-walkthrough.md">Warehouse walkthrough</a> · <a href="#architecture">Architecture</a></p>
  <img alt="Version 2.0" src="https://img.shields.io/badge/version-2.0-27845e" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" />
  <p>Created with love by <a href="https://github.com/achrafdev89">Achraf Chibane</a> ❤️</p>
</div>

![HelloFlow stock overview](docs/screenshots/stock-overview.png)

## About the project

HelloFlow WMS connects inventory intelligence with warehouse execution: receive stock against an ASN, track license plates and lots, direct putaway, allocate inventory, release picking waves, and pack and ship orders. Built as an independent portfolio project informed by practical warehouse operations, it demonstrates front-end engineering, business logic, and full-stack integration. All demo records are fictional; no employer data or proprietary WMS software is included.

**Recruiter demo:** no account or database is required in browser-local mode. [Launch the live GitHub Pages demo](https://achrafdev89.github.io/HelloFlow/).

## Visual demo

[![Animated walkthrough of the actual HelloFlow interface](docs/demo.gif)](docs/demo.mp4)

[Watch or download the 28-second MP4 walkthrough](docs/demo.mp4). This is an annotated screenshot tour of a demonstrated receiving, putaway and allocation workflow, not a continuous live screen recording.

## Screenshots

| WMS control tower | Inbound receiving |
| --- | --- |
| ![Control tower](docs/screenshots/control-tower.png) | ![Inbound receiving](docs/screenshots/inbound.png) |
| **Inventory inquiry** | **Order and wave planning** |
| ![Inventory inquiry](docs/screenshots/inventory-inquiry.png) | ![Wave planning](docs/screenshots/wave-planning.png) |
| **Directed work queue** | **RF terminal** |
| ![Work queue](docs/screenshots/work-queue.png) | ![RF terminal](docs/screenshots/rf-terminal.png) |
| **Transaction inquiry** | **Warehouse map** |
| ![Transaction inquiry](docs/screenshots/transactions.png) | ![Warehouse map](docs/screenshots/warehouse-map.png) |

<details>
<summary>Dark theme and mobile layout</summary>

![Dark theme](docs/screenshots/dark-mode.png)

<img src="docs/screenshots/mobile.png" alt="Mobile control tower" width="300" />

</details>

Screenshots were captured from the actual v2.0 source rendered in Chromium using an offline React 18 compatibility harness (the React 19/Vite production build was subsequently deployed successfully). A local UUID/storage shim was used for the capture environment. The illustrated ASN, putaway and released wave were created through the interface using fictional data.

## Engineering highlights

| Problem | Approach |
| --- | --- |
| Prevent double allocation | Atomic wave release and quantity reservation in shared domain logic |
| Keep stock consistent | LPN ledger with quantity checks for receipts, transfers, picking and shipping |
| Make directed work reliable | Validate task ownership and source, LPN, destination and quantity scans |
| Support public demos safely | Separate local fictional workspace from authenticated server mode |
| Protect server mutations | Role checks, Origin validation, session cookies and transactional PostgreSQL writes |

## Enterprise execution modules

- WMS control tower and searchable inventory/transaction inquiries.
- Advance shipping notices, partial receipts, LPNs (license plate numbers), lot and expiry, receiving dock and directed putaway.
- Pick and reserve bins, whole-LPN transfers, quality hold/release, location cycle counts.
- FIFO/FEFO allocation, atomic multi-order wave release, reserved quantities, directed pick tasks, packing and shipment.
- Reserve-to-pick replenishment preserves total inventory; the RF terminal validates source, LPN, destination and quantity.
- Task ownership uses the authenticated email (demo uses display name); supervisor/admin planning permissions enforced server-side.

[Walk through a complete warehouse workflow](docs/wms-walkthrough.md).

## Original features retained

- Inventory overview, searchable stock register, stock movements, outbound orders and reporting.
- Low-stock replenishment tasks with receipt reconciliation; atomic CSV import and formula-safe export.
- Interactive seven-zone schematic warehouse map.
- Cycle counting with stale-count protection, manual/keyboard-wedge SKU input and optional native browser barcode scanning.
- Shift scheduling, actual units/hours and aggregate units per hour.
- Activity feed and stock alerts, with server-sent workspace update events (2-second database revision check).
- Responsive design, light/dark modes, keyboard-accessible native controls.
- Optional PostgreSQL-backed mode with authenticated REST-style command endpoints and four roles.

## Quick start — recruiter demo (no database or accounts)

Requirements: Node.js 22+, npm. From the extracted project directory:

```sh
npm install
npm run dev
```

Open the local URL shown in the terminal, normally `http://localhost:5173`. Demo mode is an isolated browser-local workspace with fictional administrator access. Changes stay in localStorage. It is not an authentication boundary. This mode is appropriate for public GitHub Pages; never enter real data.

```sh
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

## Full-stack mode — local PostgreSQL

Install Docker Desktop (or use a PostgreSQL 16 database you manage). Copy `.env.example` to `.env`, set `POSTGRES_PASSWORD` and match it in `DATABASE_URL` (URL-encode special characters). Set a unique `BOOTSTRAP_PASSWORD` of at least 12 characters. Set `BOOTSTRAP_EMAIL` to your desired administrator email.

```sh
docker compose up -d --wait
npm install
npm run build:server
npm start
```

Open **http://localhost:3000** (not the Vite URL). Sign in with the bootstrap email and password. The bootstrap user is created only if not already present. Remove `BOOTSTRAP_PASSWORD` from the environment after initial provisioning. Keep `.env` private; never commit it. The server serves the compiled frontend and same-origin API. Restart/rebuild when changing source. PostgreSQL data lives in the named Docker volume; `docker compose down -v` deletes that volume.

To provision another account, temporarily add `USER_EMAIL`, `USER_NAME`, `USER_ROLE` and a unique `USER_PASSWORD` to `.env`, then run `npm run create-user`. Remove these variables afterwards. Existing accounts are unchanged; no public registration/password reset UI is included.

| Role | Permissions |
|---|---|
| admin | All operations, including destructive workspace reset |
| supervisor | Inventory, import, replenishment, counts, orders and shifts; no reset |
| operator | Stock movement, order advance, replenishment receipt, counts and shift completion |
| viewer | Read-only workspace and CSV export |

WMS-specific permissions are defined in `src/wms.js`: supervisors/admins plan ASNs, orders, waves, holds and replenishment; operators may receive, claim/confirm, transfer, count, pack and ship; viewers cannot modify records. All roles can view the shared fictional workspace; no per-employee privacy boundaries or multi-tenant isolation are implemented.

## Architecture

React + JavaScript + Vite, original CSS, Node.js HTTP server, PostgreSQL via `pg`. Shared pure business logic in `src/workspace.js` supports the local demo and authenticated server. PostgreSQL stores a single versioned JSONB workspace row and relational users/sessions. Writes are serialized in transactions with `SELECT … FOR UPDATE`; this is a deliberate small-workspace design, not a normalized high-volume WMS schema. Activity is capped at 500 events, and resetting the workspace clears prior activity. It is not a tamper-proof compliance audit log.

```text
src/                  React interface, domain logic and API client
server/               HTTP API, PostgreSQL store, account provisioning
tests/                Node unit/API/database integration and Playwright tests
.github/workflows/    CI and optional Pages deployment
docs/                 Engineering notes and release verification
```

API: `GET /api/health`, `POST /api/login`, `GET /api/me`, `POST /api/logout`, `GET /api/workspace`, `GET /api/events`, `POST /api/actions/:action`. JSON write endpoints require an authenticated session (except login), exact configured Origin, and permission for the action. Action names: `item`, `move`, `order`, `import`, `replenish`, `complete`, `count`, `shift`, `finishShift`, `reset`. Enterprise command names: `asn`, `receive`, `putaway`, `transfer`, `hold`, `fulfillment`, `wave`, `claim`, `confirm`, `pack`, `ship`, `cancelOrder`, `directed`, `locationCount`. All command results include the updated workspace and version. See `src/workspace.js` and `tests/api.test.js` for request examples. These are REST-style command endpoints rather than resource-specific CRUD endpoints.

## CSV example

```csv
SKU,Name,Category,Location,Quantity,Minimum,Unit cost
DEMO-01,Sample cartons,Packaging,B-01-01,200,50,1.25
```

Import supports 1–500 new SKUs (250 KB limit). Existing SKUs and malformed rows reject the entire batch. Barcode values must match the SKU. Native BarcodeDetector support varies by browser/device and requires camera permission in a secure context; use a USB scanner or manual entry otherwise. Physical camera hardware has not been verified. Map is schematic, not a navigation or safety tool. The old status-only demo orders are clearly separated from the new Order & wave planning module, where shipping deducts staged inventory. The original schematic map groups aggregate SKU balances by default pick face; Inventory inquiry shows actual LPN positions.

## Public portfolio deployment

The public demo is deployed at [HelloFlow](https://achrafdev89.github.io/HelloFlow/). To redeploy:
1. Under Settings → Pages, choose GitHub Actions as the source.
2. Run the **Deploy demo to GitHub Pages** workflow manually on `main`.
3. Confirm the workflow succeeds and verify the published demo.

The Pages build is demo-only. To host the authenticated version, deploy Node.js and a private PostgreSQL service on a host supporting long-lived HTTP responses, run `npm run build:server`, and set `NODE_ENV=production`, `APP_ORIGIN=https://your-host`, and server-only database credentials. Configure HTTPS termination, disable SSE buffering, and back up the database. Never expose a shared administrator demo login. Hosting is not configured automatically.

## Verification and limitations

26 Node tests passed locally (including a live HTTP API test against an in-memory test store), with one PostgreSQL integration test skipped. In a separate offline compatibility harness, Chromium successfully rendered eleven screens and exercised ASN receipt, RF putaway and wave release; mobile control tower had no horizontal overflow and no uncaught page errors were observed. The PostgreSQL integration test is included but requires `TEST_DATABASE_URL` pointing to an expendable test database. The npm registry was unreachable in the initial creation environment. The GitHub Pages workflow subsequently succeeded, including dependency installation, Node tests and the React/Vite production build. The live control tower and inventory inquiry were checked in Chrome. Full Playwright, PostgreSQL integration, Lighthouse and automated accessibility verification are separate release gates. See `docs/release-checks.md` for security review and remaining release gates. This is a portfolio release candidate, not a certified production WMS. The enterprise workflows are simplified: one SKU per ASN/order, one staging area, no carrier/ERP/EDI integrations, no multi-site execution or proprietary HighJump compatibility. Task exception recovery and large-volume indexing require further work. In browser demo mode v2 uses a fresh storage key, so v1 browser data remains separate. Existing server data without an LPN ledger is initialized from SKU balances when the first new write occurs; back up the database before upgrading.


---

<div align="center">Created with love by Achraf Chibane ❤️</div>


## Contributing

Help improve HelloFlow by reporting reproducible issues, suggesting accessibility improvements, or submitting focused changes. Read the [contributor guide](CONTRIBUTING.md) for local setup, verification steps, and safe handling of demo data.
