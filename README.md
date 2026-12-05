# Aleksandrova Retouch

A full-stack portfolio and administration website for an image retouching business.

The project contains:

- A React + TypeScript portfolio website
- A NestJS REST API
- PostgreSQL persistence through TypeORM
- JWT-based authentication and refresh tokens
- A protected administration area for managing portfolio content

## Features

- Public pages for the homepage, about, terms, and portfolio
- Photo portfolio data organized by categories and entity types
- Protected admin interface for content management
- Access and refresh token authentication
- Image upload and static file serving
- Database migrations and seeded default data/admin user

## Project Structure

```text
Source/
├── Web/                  # React single-page application
│   ├── public/           # Public assets
│   └── src/
│       ├── api/          # HTTP clients
│       ├── business/     # Domain and API models
│       ├── components/   # Pages, admin UI, and shared components
│       └── services/     # Frontend application services
├── Api/                  # NestJS REST API
│   ├── db/migrations/    # TypeORM migrations
│   └── src/
│       ├── app-modules/  # Categories, columns, photos, users, entity types
│       └── configs/      # Application, database, JWT, and environment config
└── runApp.bash           # Starts the web app and API together
```

## Technology Stack

### Frontend

- React 18
- TypeScript
- Create React App
- Material UI
- React Router
- TanStack Query
- MobX
- Axios
- Formik and Yup

### Backend

- NestJS 9
- TypeScript
- PostgreSQL
- TypeORM
- Passport and JWT
- bcrypt
- class-validator

## Prerequisites

- Node.js and npm
- PostgreSQL 12 or newer
- Docker, if PostgreSQL is run in a container

## Database Setup

The API reads database and JWT values from `Source/Api/src/configs/envs/development.env`.

Create the environment file from the template:

```bash
cp Source/Api/src/configs/envs/template.env \
  Source/Api/src/configs/envs/development.env
```

Update the values in `development.env`:

```dotenv
DB_HOST='localhost'
DB_PORT=5432
DB_USERNAME='postgres'
DB_PASSWORD='your-password'
DB_NAME='kate_website'
STATIC_FOLDER_NAME='client'
ACCESS_SECRET_KEY='a-long-random-access-secret'
REFRESH_SECRET_KEY='a-long-random-refresh-secret'
```

A PostgreSQL container can be started for local development:

```bash
docker run --name kate-website-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=your-password \
  -e POSTGRES_DB=kate_website \
  -p 5432:5432 \
  -d postgres
```

Run migrations from the API directory:

```bash
cd Source/Api
npm install
npm run build
npm run typeorm:prod -- migration:run
```

The migrations create the database structure and seed default entity types and an admin account.

## Local Development

Install dependencies in both applications:

```bash
cd Source/Web
npm install

cd ../Api
npm install
```

Start the API:

```bash
cd Source/Api
npm run start:dev
```

The API listens at `http://localhost:9000`.

In another terminal, start the React development server:

```bash
cd Source/Web
npm start
```

The website is available at `http://localhost:3000`.

The frontend automatically uses `http://localhost:9000` when opened on `localhost`.

### Start Both Processes

From `Source`, the helper script starts both applications:

```bash
cd Source
bash runApp.bash
```

## API Overview

Main public and protected resources include:

| Resource | Base path | Purpose |
| --- | --- | --- |
| Authentication | `/auth` | Login, logout, signup, and refresh |
| Categories | `/categories` | Portfolio category management |
| Entity types | `/entity-types` | Content type management |
| Photos | `/photos` | Portfolio image management and ordering |
| Columns | `/columns` | Portfolio column data |

The API enables CORS for `http://localhost:3000` and stores refresh tokens in an HTTP-only cookie.

## Common Commands

### Frontend

```bash
cd Source/Web
npm start        # Start development server
npm test         # Run tests interactively
npm run build    # Build production assets
```

### Backend

```bash
cd Source/Api
npm run start:dev       # Start API with file watching
npm run build           # Compile the API
npm test                # Run unit tests
npm run test:e2e        # Run end-to-end tests
npm run lint            # Lint and fix TypeScript files
```

### Database Migrations

```bash
cd Source/Api
npm run migration:create --name=NameOfMigration
npm run migration:generate --name=NameOfMigration
npm run migration:run
npm run migration:revert
npm run schema:sync
```

Migration scripts must be run with the appropriate compiled environment and database configuration.

## Production Build

Build the frontend:

```bash
cd Source/Web
npm run build
```

Build the API:

```bash
cd Source/Api
npm run build
npm run start:prod
```

Production environment variables should be placed in:

```text
Source/Api/src/configs/envs/production.env
```

The API serves the files in `Source/Api/client` as static assets. For deployment, configure the host and reverse proxy so frontend requests to `/api` are routed to the NestJS server.

## Notes

- Do not commit real database passwords or JWT secrets.
- Replace seeded credentials and secrets before deploying to a public environment.
- The frontend production API fallback is derived from `window.location.host` and expects the API under `/api`.
- Uploaded portfolio files may require persistent storage or an object storage service in containerized deployments.
