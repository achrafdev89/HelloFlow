# Engineering notes

- One command reducer keeps local demo and server behavior aligned. Server always revalidates commands; UI permissions are only a convenience.
- Transactional row locking prevents two concurrent receipts from overwriting each other. Cycle counts require the expected quantity to match current stock.
- CSV parser supports quoted values, CRLF and quoted commas; import rejects duplicates and malformed rows without partial changes. Formula-safe export protects common spreadsheet clients.
- Session cookies stay out of JavaScript storage. Production requires HTTPS origin. The public demo is deliberately local-only.
- SSE communicates workspace versions rather than credentials or full data; authorized clients fetch the latest workspace. Polling is deliberately small-scale.
- Trade-offs: one JSONB workspace instead of normalized domain tables; simplified replenishment receipts, manual shifts, no lot tracking, no ERP integration, no immutable audit log. These are demonstrable portfolio choices rather than enterprise production claims.
