# Growth Scholar — MERN

A MERN (MongoDB · Express · React · Node) rebuild of the original static
Growth Scholar site. Every page from the static build is here, backed by real
data, a real REST API, and real authentication instead of hardcoded markup.

The original static site is left untouched in `../Growth Scholar/` as the
visual reference.

---

## Quick start

```bash
# 1. install everything (root, server, client)
npm run install:all

# 2. point the server at your MongoDB
cp server/.env.example server/.env      # defaults to mongodb://127.0.0.1:27017/growth-scholar

# 3. load the catalogue content (13 courses, workshops, blog posts, channels…)
#    Idempotent, deletes nothing, safe to re-run.
npm run seed

# 4. add the demo accounts and sample activity (development only — this one
#    WIPES accounts, enrollments, payments and certificates first, and refuses
#    to run with NODE_ENV=production). Needs SEED_PASSWORD in server/.env.
npm --prefix server run seed:demo

# 5. run both apps
npm run dev
```

- Client: <http://localhost:5173>
- API: <http://localhost:5000/api>

Vite proxies `/api` to the Express server, so there is nothing to configure on
the client side.

### Seeded accounts

| Role | Email |
|---|---|
| Student | `priya.sharma@email.com` |
| Admin / creator | `team@growthscholar.in` |

**The password is whatever you put in `SEED_PASSWORD`.** It is not printed here,
not printed by the seeder, and not hard-coded anywhere — the shared value that
used to live in this table also shipped on the live login page, which is the
whole reason it now comes from the environment:

```bash
# server/.env
SEED_PASSWORD="1234567890"
```

`npm --prefix server run seed:demo` refuses to run without it.

### The two halves of the seeder

| Command | What it does |
|---|---|
| `npm run seed` | **Content.** Upserts courses, programs, workshops, posts, channels, practice items, badges and settings by natural key. Deletes nothing. Never touches accounts, enrollments, payments or certificates. Safe against production, repeatedly. |
| `npm --prefix server run seed:demo` | **Demo data.** DESTRUCTIVE — wipes accounts, enrollments, transactions, customers, leads and community content, then rebuilds the fabricated dataset. Refuses to run under `NODE_ENV=production`. |
| `npm --prefix server run seed:all` | content, then demo — a full local dataset. |
| `npm --prefix server run seed:help` | the full usage, including the flags. |

Pass `-- --keep-users` to a demo seed to keep existing accounts.

Going live is a different sequence — `seed:admin`, `seed:prepare` and
`seed:audit`. See [docs/going-live-content.md](docs/going-live-content.md).

---

## Layout

```
growth-scholar-mern/
├── server/
│   └── src/
│       ├── index.js              express app, route mounting
│       ├── config/               env + mongo connection
│       ├── models/               28 mongoose models
│       ├── routes/               public, student, community
│       │   └── admin/            the guarded /api/admin tree
│       ├── middleware/           auth (JWT cookie), errors, validation
│       ├── seed/                 seed.js + data/ transcribed from the static HTML
│       └── utils/                csv helpers, generic CRUD router
└── client/
    └── src/
        ├── App.jsx               the whole route tree + legacy .html redirects
        ├── index.css             tailwind + the decorative gradients
        ├── layouts/              Public / Student / Community / Admin shells
        ├── components/           ui kit, plus public/ student/ community/ admin/
        ├── pages/                one folder per area
        ├── api/                  axios client + admin query hooks
        ├── context/              AuthContext
        └── data/                 nav trees, filter options, page furniture
```

---

## What maps to what

| Static site | This app |
|---|---|
| `index.html` | `/` |
| `courses/index.html` | `/courses` — filtering now runs server-side, same URL params |
| `courses/marketing.html` | `/courses/category` |
| `courses/seo.html` | `/courses/:slug` |
| `programs/complete-growth-marketing.html` | `/programs/:slug` |
| `workshops/*.html` | `/workshops`, `/workshops/:slug` |
| `blog/*.html` | `/blog`, `/blog/:slug` |
| `student/*.html` (8 pages) | `/student/*` — now behind auth |
| `community/*.html` (3 pages) | `/community/*` — now behind auth |
| `admin/*.html` (34 pages) | `/admin/*` — now behind an admin role |
| — | `/login`, `/signup` (new; the static site had no auth) |

Old `.html` paths redirect to their new routes, so existing links keep working.

### Styling

The Tailwind theme in `client/tailwind.config.js` is the original CSS custom
property set, ported value-for-value — the same brand teal `#135855`, accent
`#3ecf8e`, radii, shadows, easing curve, Satoshi font stack and breakpoints.
The original stylesheets were desktop-first with `max-width` queries, so the
theme declares `mx-1100`, `mx-960`, `mx-640` and friends rather than
mobile-first `sm`/`md`/`lg`.

The ~125 decorative gradients (course thumbnails, banner washes) live in
`client/src/index.css` as plain CSS, deliberately outside `@layer components`:
a course's thumbnail class comes from the database at runtime, so Tailwind's
content scanner never sees it and would otherwise tree-shake the rule away.

---

## API

Everything is under `/api`. Public reads are open; writes and the admin tree
are guarded by a JWT in an httpOnly `sameSite=lax` cookie.

```
GET  /config                                     # feature flags for the browser
POST /auth/register  /auth/login  /auth/logout    GET /auth/me   PATCH /auth/me
GET  /courses?price&type&topic&lang&rating&duration&sort&q&limit
GET  /courses/:slug   /courses/facets
GET  /programs/:slug  /workshops  /workshops/:slug  /blog  /blog/:slug
POST /leads           /workshops/:id/register

# student — requires a session
GET  /me/dashboard /me/enrollments /me/certificates /me/achievements /me/practice
POST /enrollments    PATCH /enrollments/:id/progress
GET  /enrollments/course/:slug
GET  /live           POST /live/:id/book

# community — requires a session
GET  /channels  /feed  /channels/:slug/posts  /posts/:id/comments
POST /posts  /posts/:id/like  /posts/:id/comments

# admin — requires role=admin on every route
GET   /admin/stats
CRUD  /admin/courses     PUT /admin/courses/:id/{settings,curriculum,pages,pricing,drip,automation}
      POST /admin/courses/:id/publish   GET /admin/courses/:id/students
      POST|GET|DELETE /admin/courses/:id/lessons/:lessonId/video   # Bunny upload presign / status / detach
CRUD  /admin/customers   POST /admin/customers/:id/enroll   GET /admin/customers/export
CRUD  /admin/transactions  POST /admin/transactions/:id/refund  GET /admin/transactions/export
CRUD  /admin/email/{broadcasts,lists,contacts}
      POST /admin/email/broadcasts/:id/send   POST /admin/email/contacts/import
CRUD  /admin/funnels     PUT /admin/funnels/:id/{steps,automation}
      GET /admin/funnels/:id/{overview,leads,leads/export}   GET /admin/funnels/leads
CRUD  /admin/live/{classes,bookings}   GET /admin/live/calendar
CRUD  /admin/gamification/badges  GET|PUT /admin/gamification/{points,settings}
      GET /admin/gamification/leaderboard?period=week|month|all
GET   /admin/community   CRUD /admin/community/channels
GET   /admin/settings    PUT /admin/settings/{branding,menu,help,domain}
```

`requireRole('admin')` is applied once, on the whole `/api/admin` router — the
client-side `<ProtectedRoute role="admin">` only mirrors it for UX. A
hand-crafted request from a student session still gets a 403.

### Feature flags

Three modules have finished UI and no behaviour behind it, so they ship hidden:

| Flag | Hides | Why it is off |
|---|---|---|
| `FEATURE_FUNNELS` | `/admin/funnels/*`, `/api/admin/funnels/*` | no public `/f/*` pages exist, so every view and lead figure is invented |
| `FEATURE_EMAIL` | `/admin/email/*`, `/api/admin/email/*` | no mail transport: "Send" marks a campaign sent and mails no one |
| `FEATURE_GAMIFICATION` | `/admin/gamification/*`, `/student/achievements`, `/api/admin/gamification/*`, `/api/me/achievements`, the seeds/streak tiles | nothing awards seeds, so a real learner sits at 0 forever |

Set a flag to `1` in `server/.env` and restart: the admin nav entries, the
client routes and the API all come back. Nothing is deleted — the server reads
the flags in `config/env.js`, enforces them in `middleware/features.js`, and the
browser reads them once from `GET /api/config` (`context/FeatureContext.jsx`).

---

## Notes on behaviour carried over

- **Catalog filtering** keeps the original URL contract exactly, including the
  quirk that "Paid" is pre-selected when the URL carries no facet at all, the
  9-per-page "View more" step, and the removable chip row. The filtering itself
  moved to MongoDB.
- **Mentor popup** still fires 60 seconds in, opens instantly with `?mentor`,
  and stays dismissed for the rest of the session via
  `sessionStorage['gs_mentor_popup']`. Submissions now create a `Lead`.
- **The admin dashboard chart** is hand-written inline SVG, as it was
  originally — no charting library was added, so the look is unchanged.
- **Course modules** are called "modules" on the public course page and
  "sections" in the admin curriculum editor, matching the original wording.
  They are the same embedded documents.
- Seeded progress percentages are derived from the lessons actually marked
  complete, so the number does not jump the first time a learner clicks.

## Scripts

| Command | What it does |
|---|---|
| `npm run install:all` | install root + server + client |
| `npm run dev` | Express on :5000 and Vite on :5173 together |
| `npm run seed` | publish catalogue content — idempotent, deletes nothing |
| `npm run build` | production build of the client into `client/dist` |
| `npm start` | run the API, which also serves `client/dist` on the same origin |
| `npm test` | build the client, then run the money-path test suite |
| `npm run lint` | ESLint over both packages |
| `npm run format` | Prettier over both packages |
| `npm run check` | lint + format check + tests |

Deployment, email DNS, Bunny, Razorpay, mobile QA and observability each have a
runbook in [docs/](docs/).
