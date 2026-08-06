# JobPilot AI

JobPilot AI is a React frontend for managing a job search workflow. It lets users sign up, log in, view their profile dashboard, save and browse vacancies, open vacancy details, and manage resumes.

The application is part of a fullstack system. It expects a backend API for authentication, user data, vacancies, and resumes.

## Features

- User registration and login
- JWT access token storage in `localStorage`
- Authenticated profile loading
- Dashboard with profile data and quick actions
- Vacancy list with company, salary, work format, location, description, and requirements
- Vacancy details page with loading, error, invalid-id, and not-found states
- Resume list loaded from the backend
- Resume creation form with a live preview
- Sidebar navigation across the main app sections
- Placeholder pages for applications and AI analysis

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- SCSS
- Fetch API
- Oxlint

## Project Structure

```text
src/
  api/          Backend API request helpers
  assets/css/   Page and component styles
  components/   Shared UI components
  pages/        Route-level pages
  App.tsx       Application routes
  main.tsx      React entry point and router setup

public/images/  Sidebar icons and static images
```

## App Sections

| Section | Icon | Current state |
| --- | --- | --- |
| Dashboard | <img src="public/images/dashboard.svg" width="20" alt="Dashboard icon" /> | Implemented profile dashboard |
| Jobs | <img src="public/images/jobs.svg" width="20" alt="Jobs icon" /> | Implemented vacancy list and details |
| Resume | <img src="public/images/resume.svg" width="20" alt="Resume icon" /> | Implemented resume list and creation |
| Applications | <img src="public/images/applications.svg" width="20" alt="Applications icon" /> | Placeholder page |
| Analytics | <img src="public/images/analytics.svg" width="20" alt="Analytics icon" /> | Sidebar link only |
| AI Assistant | <img src="public/images/ai.svg" width="20" alt="AI assistant icon" /> | AI analysis placeholder route exists as `/analysing` |

## Routes

- `/` - login page
- `/login` - user login
- `/register` - account creation
- `/dashboard` - user dashboard
- `/vacancies` - vacancy list
- `/vacancies/create` - vacancy creation route
- `/vacancies/:id` - vacancy details
- `/resumes` - resume list
- `/resumes/create` - resume creation
- `/applications` - applications placeholder
- `/analysing` - AI analysis placeholder

## API

The frontend currently uses a hardcoded backend base URL:

```text
http://127.0.0.1:8000
```

Used endpoints:

- `POST /auth/login` - user login
- `POST /auth/register` - user registration
- `GET /auth/me` - current user profile
- `GET /vacancies` - vacancy list
- `POST /vacancies` - vacancy creation
- `GET /vacancies/:id` - vacancy details
- `GET /resumes` - resume list
- `POST /resumes` - resume creation

Protected requests use:

```text
Authorization: Bearer <accessToken>
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run the linter:

```bash
npm run lint
```

Preview the production build:

```bash
npm run preview
```

## Development Notes

- The API base URL is duplicated across files in `src/api/`; moving it to an environment variable or shared config would make deployment easier.
- Sidebar links include `/analytics`, `/assistant`, `/notifications`, and `/settings`, but only the routes listed above are currently registered in `src/App.tsx`.
- Vacancy creation is in progress: `src/api/createVacancies.ts` and a draft page exist, while the current `/vacancies/create` route should be verified before relying on it.

## Status

The project is in active development. Authentication, dashboard, vacancy browsing, vacancy details, resume listing, and resume creation are implemented. Application tracking, analytics, settings, notifications, and the full AI assistant flow are still pending.
