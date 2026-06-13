# She Can Foundation

Website for She Can Foundation, a nonprofit empowering women through education and mentorship.

## Setup

```bash
npm install
cp .env.example .env
# Edit .env with your values
npx prisma migrate dev
npx prisma generate
npm run dev
```

## Environment Variables

```
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="your-password"
```

## Deploy

Push to Vercel with the same env vars (use PostgreSQL in production).
