# MediCare Connect Client

Next.js frontend for MediCare Connect, a role-based healthcare appointment platform for patients, doctors, and admins.

## Features

- Public home page with banner, specializations, featured doctors, stats, benefits, and testimonials
- Find Doctors page with search, specialization filter, sorting, pagination, and card/table layout toggle
- Doctor details page with appointment booking modal
- Authentication pages for login and registration
- Patient dashboard for appointments, payments, and reviews
- Doctor dashboard for appointments, prescriptions, schedule, and profile updates
- Admin dashboard for users, doctors, appointments, payments, and analytics charts
- Dark/light theme toggle with DaisyUI
- Protected dashboard routes through `middleware.ts`

## Tech Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- DaisyUI
- Recharts
- Framer Motion
- Axios
- React Hot Toast
- Stripe React SDK

## Environment Variables

Create or update `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_better_auth_secret_here
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
```

## Run Locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

## Useful Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Related Project

Run the Express API from `../medicare-connect-server` before testing authenticated dashboard workflows.
# MediCare Connect Client

Next.js frontend for the Doctor Appointment Management System.

## Local setup

```bash
npm install
copy .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_API_URL` to the backend API URL. Public browser variables may be
visible in the client bundle; never place private keys in `NEXT_PUBLIC_*` values.
