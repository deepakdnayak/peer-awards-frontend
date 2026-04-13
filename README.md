# Peer Awards Frontend

A React + TypeScript + Vite frontend for a classroom peer awards system.

This app provides an interactive student/admin interface for suggesting award titles, nominating classmates, voting, and reviewing final results.

## Project overview

The frontend is built with:

- `React` + `TypeScript`
- `Vite`
- `Zustand` for auth state management
- `React Router v7` for protected routes
- `Axios` for HTTP requests
- `Tailwind CSS` for styling
- `Framer Motion` for animations
- `react-hot-toast` for notifications
- `lucide-react` for icons

## App features

### Student experience

- login with USN and OTP
- student dashboard with quick actions
- suggest new award titles
- view and vote on suggested titles
- nominate classmates for awards
- cast final votes
- view award results

### Admin experience

- admin dashboard with live statistics
- manage award titles and nominations
- finalize award rounds
- view final results

## Architecture

### Routing

Routes are defined in `src/App.tsx`:

- `/login` — authentication page
- `/student/dashboard`, `/student/titles`, `/student/nominations`, `/student/vote`, `/student/results`
- `/admin/dashboard`, `/admin/titles`, `/admin/nominations`, `/admin/finalize`, `/admin/results`

Authenticated routes are protected by role-based guards.

### Authentication

Auth state is stored in `src/store/authStore.ts` and persisted by `localStorage`.

- tokens are added to requests by the Axios interceptor in `src/api/axios.ts`
- unauthorized responses redirect users to `/login`
- app bootstraps by verifying `/auth/me` on load

### API contract

The frontend expects the backend API base URL to be configured via:

```env
VITE_API_BASE_URL=http://localhost:4000
```

The app calls endpoints such as:

- `POST /api/auth/send-otp`
- `POST /api/auth/verify-otp`
- `GET /api/auth/me`
- `GET /api/titles`
- `POST /api/titles`
- `POST /api/titles/vote`
- `GET /api/final/admin/stats`

## Folder structure

Important files and directories:

- `src/main.tsx` — application entry point
- `src/App.tsx` — routes and auth guards
- `src/api/axios.ts` — Axios instance and interceptors
- `src/store/authStore.ts` — authentication store
- `src/types/index.ts` — shared TypeScript interfaces
- `src/pages/LoginPage.tsx` — login page and OTP flow
- `src/components/layout/StudentLayout.tsx` — student layout shell
- `src/components/layout/AdminLayout.tsx` — admin layout shell
- `src/pages/student` — student workflow pages
- `src/pages/admin` — admin workflow pages
- `src/components/ui` — reusable UI components

## Setup

### Requirements

- Node.js 20+
- npm

### Install dependencies

```bash
npm install
```

### Local development

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Notes

- This repository contains only the frontend application.
- A compatible backend is required for authentication and awards APIs.
- Update `src/types/index.ts` if backend response shapes change.

---