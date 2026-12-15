# HelloFlow v2.0 release checks

## Implemented safeguards (code review, not penetration test)
- scrypt password hashes with random salts, cryptographically random sessions stored as SHA-256 hashes, 8-hour expiry, HTTP-only SameSite Strict cookies; Secure cookies when HTTPS configured.
- Exact Origin check for writes, server-side command authorization, parameterized SQL, bounded JSON and CSV requests, validation of stock/shift counts, transactional workspace changes.
- Login throttling per socket IP, CSP and basic security headers. The limiter is process-local and not suitable for a distributed or reverse-proxied production setup without further engineering.
- No real employee/employer data, no embedded production credentials, no frontend API keys. Test passwords are fictional and used only in tests.
- Keyboard-native controls, skip link, focus-managed original modal, labels and status/error regions. Requires a complete WCAG review; not certified accessible.
- Build assets can be cached, no large chart dependency, no unnecessary frontend requests in demo mode. SSE uses periodic revision checks, not a message broker.

## Verification gates
- [x] Original 10 domain tests
- [x] 7 new workspace command tests
- [x] 8 enterprise WMS domain tests (ASN, directed putaway, FEFO, wave atomicity, holds, replenishment, cycle counts, role checks)
- [x] 1 actual HTTP API test using test-only in-memory storage (login, logout, origin, permissions)
- [ ] PostgreSQL integration test with a disposable database (CI configured)
- [ ] npm install, lockfile creation and dependency audit (`npm audit`)
- [ ] Real Vite builds for both modes; Playwright browser suite (CI configured)
- [ ] Lighthouse, accessibility audit with axe or equivalent, keyboard and screen reader review
- [ ] Browser camera/USB scanner test, mobile/device checks, two-client SSE verification, backup/restore exercise
- [ ] Production HTTPS, stronger rate limiting, operational monitoring, secret rotation, data retention and threat model
- [ ] Public GitHub deployment and actual link/screenshot capture

No security guarantee, production-readiness certification, performance score, or external audit is claimed. Single workspace, small demonstration data volumes only. All users can read the same data. Do not enter actual workplace data.

All four JSX files passed an offline TypeScript transpilation syntax diagnostic check (source remains JavaScript). npm registry DNS lookup failed (EAI_AGAIN), so the React/Vite build and new browser workflows could not be tested here. Subsequent offline Chromium compatibility capture used React 18 and a UUID/storage shim: eleven screenshots, successful demo ASN receipt, directed putaway and wave release, and no mobile control-tower horizontal overflow or uncaught page errors. This is not a React 19 production build or full Playwright suite. PostgreSQL test skipped without TEST_DATABASE_URL.
