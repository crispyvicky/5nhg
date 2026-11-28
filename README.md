# NHG Pharma

Website for **New Horizon Global Pharma** — global pharmaceutical sourcing and supply across APIs, intermediates, and pellets.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm start` — run production server
- `npm run lint` — lint the project
- `npm run db:setup` — create database + seed admin user

## Admin panel

1. Copy `.env.example` to `.env` and set secrets/password
2. Run `npm run db:setup`
3. Start `npm run dev`
4. Open [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

Default local admin (change in production):

- Email: `admin@nhgpharma.com`
- Password: `NHGAdmin@2026`

From the admin panel you can create, edit, publish, and delete blogs with a rich text editor and image uploads. Public posts appear at `/blog`.
