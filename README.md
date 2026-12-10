# GrowthOS
Mobile-first personal development app: plan three priorities, practise, review. Streaks, XP, badges, charts, 30-day journey, money log, exports, installable PWA.

## Run locally
1. Server: `cd server && cp .env.example .env` (set MONGO_URI and two different long random secrets) then `npm i && npm run dev`
2. Client: `cd client && cp .env.example .env && npm i && npm run dev` then open http://localhost:5173
3. Optional demo data: `cd server && npm run seed` then log in with demo@growthos.dev / Demo12345 (never runs in production)
4. Tests: `cd server && npm test`

## Structure
`server/src/modules/<feature>/` holds routes, controller, service, repository, model and validation (same pattern as HM-SaaS).
`client/src/features/<feature>/` mirrors the backend modules. TanStack Query owns API data, Redux owns theme and celebration state.

## Security
Helmet, CORS allow-list, httpOnly cookies, hashed rotating refresh tokens with reuse detection, bcrypt(12), Zod validation on every write, NoSQL-injection sanitising, rate limits (stricter on auth and export), CSV formula-injection protection, every query scoped to the signed-in user.

## Deploy notes
Serve the client over HTTPS. For a client and API on different domains, set NODE_ENV=production on the server (cookies become Secure and SameSite=None), set CLIENT_URL to the client origin, and set VITE_API_URL on the client.

## Known limits
- Offline: screens you have already opened work offline. Changes made offline wait and send when you reconnect, but are lost if you close the app first.
- Reminders show inside the app. Push notifications while the app is closed need a push service and are not built.
- The cached data is stored in the browser, and is cleared on log out. Avoid using the app on shared devices without logging out.

## Install as an app (PWA)
The client is an installable web app (manifest, service worker, maskable and Apple icons, app shortcuts).
- It must be served over HTTPS (localhost counts for testing). Test the real thing with `cd client && npm run build && npm run preview`, not `npm run dev`.
- Android and desktop Chrome/Edge: use the Install button on the Profile page or the Today banner (or the browser's install icon).
- iPhone/iPad: Safari, Share, Add to Home Screen. The app shows these steps itself.
- After you deploy a new version, the app updates itself on the next open.

## Evidence wall, week strip and weekly review
- **Evidence wall** (`/evidence`): every moment, study note and values reflection in one scrollable, filterable list, with a "show me one" button for hard days. API: `GET /api/evidence/v1/list?kind=&cursor=`, `/stats`, `/random`; `DELETE /api/courageMoment/v1/:id`.
- **Week strip** (on Today): the last 7 days. Tap a day to tick priorities and habits you forgot, plan it, or add its review. Edits are limited to the last 7 days and update your streak and XP. API: `GET /api/day/v1/week`, `GET /api/day/v1/:dateKey`, `PUT /:dateKey/plan`, `PUT /:dateKey/priority/:i/toggle`, `POST /:dateKey/checkin`, `PUT /:dateKey/review`. `/plan?date=YYYY-MM-DD` and `/review?date=` work for past days.
- **Weekly review** (`/week`): headline, days counted, priorities, habit %, study time, balance by area, suggestions, highlights, and a one-line focus for next week that shows on Today. API: `GET /api/weekly/v1/summary?week=`, `GET/PUT /api/weekly/v1/focus`.
- `npm run seed` now adds sample moments, reflections and a weekly focus so these screens have content.
