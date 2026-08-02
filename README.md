# JobPilot AI

JobPilot AI is a frontend application for organizing a job search workflow. It helps users keep vacancies in one place, review job details, access their profile, and prepare for future AI-powered resume-to-vacancy matching.

The project is part of a fullstack system: the frontend communicates with a backend API for authentication, user profile data, and vacancy data.


## Features

- User registration and login
- JWT token storage in `localStorage`
- Current user profile loading
- Dashboard with profile information and quick actions
- Vacancy list with company, salary, work format, location, description, and requirements
- Dynamic vacancy details page
- Loading, error, and empty-state handling
- Sidebar navigation between main app sections
- Prepared sections for resumes, applications, analytics, and AI resume analysis

## App Sections

| Section | Icon | Description |
| --- | --- | --- |
| Dashboard | <img src="public/images/dashboard.png" width="20" alt="Dashboard icon" /> | Main user area with profile data and quick actions |
| Jobs | <img src="public/images/jobs.png" width="20" alt="Jobs icon" /> | Vacancy list and vacancy details |
| Resume | <img src="public/images/resume.png" width="20" alt="Resume icon" /> | Planned section for managing resumes |
| Applications | <img src="public/images/applications.png" width="20" alt="Applications icon" /> | Planned section for tracking job applications |
| Analytics | <img src="public/images/analytics.png" width="20" alt="Analytics icon" /> | Planned section for job search analytics |
| AI Assistant | <img src="public/images/ai.png" width="20" alt="AI assistant icon" /> | Planned AI-powered resume and vacancy analysis |

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- SCSS
- Fetch API
- Oxlint

## Project Structure

```text
src/
  api/          Backend API requests
  assets/css/   Page and component styles
  components/   Reusable UI components
  pages/        Application pages
  App.tsx       Application routing
  main.tsx      Entry point
```

## Routes

- `/login` - user login
- `/register` - account creation
- `/dashboard` - user dashboard
- `/vacancies` - vacancy list
- `/vacancies/:id` - vacancy details
- `/resumes` - resumes section
- `/applications` - applications section
- `/analysing` - AI resume analysis section

## API

The frontend expects the backend API to run at:

```text
http://127.0.0.1:8000
```

Used endpoints:

- `POST /auth/login` - user login
- `POST /auth/register` - user registration
- `GET /auth/me` - current user profile
- `GET /vacancies` - vacancy list
- `GET /vacancies/:id` - single vacancy details

Protected requests use the following header:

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

## Status

The project is currently in development. Authentication, dashboard, vacancy loading, and vacancy details are implemented. The next planned steps are full resume management, application tracking, and AI-based resume matching.
