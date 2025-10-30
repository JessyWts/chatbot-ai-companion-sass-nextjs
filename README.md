This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Required

- Node.js version "^18.18.0 || ^19.8.0 || >= 20.0.0" is required.
- Docker
- Clerk account [Clerk](https://dashboard.clerk.com/)
- Prisma [docs](https://www.prisma.io/docs/getting-started)
- Supabase [docs](https://supabase.com/)
- Stripe account https://dashboard.stripe.com/
- Cloudinary account https://cloudinary.com/

## Getting Started

Create .env file
att root folder create .env

```bash
nano .env

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxx

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/

NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/

DATABASE_URL="postgresql://postgres.{id_project}:{password}@{server}.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection to the database. Used for migrations.
DIRECT_URL="postgresql://postgres:{password}@db.{id_project}.supabase.co:5432/postgres"

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=xxxxxxxxxxxx
CLOUDINARY_API_KEY=xxxxxxxxxxxx
CLOUDINARY_API_SECRET=xxxxxxxxxxxx

```

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Setup & Commands

### Makefile

prismastudio: #open url to see created models and data

```bash
npx prisma studio
```

generate schema

```bash
npx prisma generate
```

push schema to DB

```bash
 npx prisma db push
```

rescue from DB

```bash
 npx prisma db pull
```

reset all datas and tables and use init seed script

```bash
 npx prisma migrate reset
```

### Prisma Setup

**Install Prisma & prisma client**

```bash
npm install -D prisma

npm i @prisma/client
```

Init prisma folder

```bash
npx prisma init
```

This command reads your Prisma schema and generates your Prisma Client library

```bash
npx prisma generate
```

List prisma models and datas at => http://localhost:5555/

```bash
npx prisma studio
```

**Prisma DB interactions**

Apply prisma/schema.prisma to database

```bash
npx prisma db push
```

Update prisma/schema.prisma from database

```bash
npx prisma db pull
```

**Prisma Migrate**

To apply your Prisma schema changes to your database, use the prisma migrate dev CLI command

```bash
npx prisma migrate dev
```

This command did three things:

It created a new SQL migration file for this migration in the prisma/migrations directory.
It executed the SQL migration file against the database.
It ran prisma generate under the hood (which installed the @prisma/client package and generated a tailored Prisma Client API based on your models).

```bash
npx prisma migrate dev --name "name of migration"
```

create only the migration up change not apply to db

```bash
npx prisma migrate dev --name add_chapter --create-only
```

Skip triggering seed

```bash
npx prisma migrate dev --skip-seed"
```

Reset Database delete all datas and tables and execute
migration/00_init/migration.sql if you have one

```bash
npx prisma migrate reset
```

**Prisma Migrate diff** => [Learn more](https://fig.io/manual/prisma/migrate/diff)

Migration up empty schema model to completed schema model

```bash
npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script > prisma/migrations/00_init/migration.sql
```

Migration up to update schema model from database to prisma/schema.prisma

```bash
npx prisma migrate diff --from-schema-datasource prisma/schema.prisma --to-schema-datamodel prisma/schema.prisma --script > prisma/migrations/db_update/migration.sql
```

Migration down - Init - Compare le(s) schema(s) présent dans le fichier prisma/schema.prisma à un schema vide pour créer prisma/migrations/00_init/migration_down.sql

```bash
npx prisma migrate diff --from-schema-datamodel prisma/schema.prisma --to-empty --script > prisma/migrations/00_init/migration_down.sql
```

Exemple Down

```bash
npx prisma migrate diff --from-schema-datamodel prisma/schema.prisma --to-schema-datasource prisma/schema.prisma --script > prisma/migrations/01_add_chapter/migration_down.sql
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
