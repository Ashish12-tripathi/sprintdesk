# SprintDesk

SprintDesk is a production-style sprint management dashboard built for the Frontend Engineer assignment. It follows the required React + TypeScript + Vite + TanStack Query + Zustand + Tailwind + React Router + Recharts + dnd-kit + Vitest stack.

## Features

- DummyJSON authentication with access token in memory and refresh token in localStorage.
- Axios Bearer-token interceptor with silent refresh and failed-request retry.
- Protected routes and session validation on page refresh.
- Four-column Kanban board: Backlog, In Progress, Review, Done.
- First 30 JSONPlaceholder todos transformed into the SprintDesk task domain model.
- dnd-kit drag/reorder across and within columns.
- Zustand persistence across refreshes.
- Task drawer with editing, comments, assignee, priority, due date, and delete confirmation.
- Analytics derived from live board state using Recharts.
- Simulated real-time notifications using polling of JSONPlaceholder posts.
- Notification read/unread state persisted in Zustand + localStorage.
- Polling pauses while the browser tab is hidden.
- Responsive layout and mobile navigation.
- Light/dark theme.
- Reusable UI primitives built from Tailwind CSS.
- Route-level lazy loading.
- Unit tests for board state, toast behavior, and auth-request behavior.

## Run locally

Requirements: Node.js 20+ recommended.

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

### Demo login

Username: `emilys`
Password: `emilyspass`

DummyJSON currently documents this demo credential format and returns access + refresh tokens from `/auth/login`. See the official docs: https://dummyjson.com/docs/auth

## Production build

```bash
npm run build
npm run preview
```

## Tests

```bash
npm run test
```

## Architecture

```text
React UI
  ├── React Router (routing)
  ├── TanStack Query (server/API state)
  └── Zustand (client state)
        ├── Auth state
        ├── Board state
        ├── Notification state
        └── Theme state

API layer
  ├── DummyJSON auth
  └── JSONPlaceholder tasks/notifications

UI layer
  ├── Tailwind design primitives
  ├── Kanban + dnd-kit
  └── Recharts analytics
```

## API decisions

The assignment asks for JSONPlaceholder data but also requires task fields that JSONPlaceholder todos do not natively provide (priority, assignee, due date, comments, status). The implementation therefore treats the JSONPlaceholder todo as the server source record and normalizes/enriches it into a strongly typed SprintDesk `Task` domain model on the client.

The board itself is intentionally persisted locally because the provided APIs are public mock APIs rather than a SprintDesk backend. Create/edit/delete operations therefore update the persisted Zustand board state.

## Authentication design

- Access token: memory only, matching the assignment requirement.
- Refresh token: localStorage simulation.
- Request interceptor: attaches `Authorization: Bearer ...` automatically.
- Response interceptor: on 401, refreshes once and retries the original request.
- Concurrent refresh calls share one `refreshPromise` to avoid refresh storms.
- If refresh fails, authentication is cleared and the protected route redirects to login.

The profile menu includes **Simulate token expiry**. This replaces the in-memory access token with an expired demo value; the next authenticated `/auth/me` request demonstrates the interceptor's refresh path.

## Performance / accessibility notes

- `/board` and `/analytics` are loaded with React.lazy + Suspense.
- Expensive analytics transformations use memoization based on board state.
- Task cards are memoized.
- Polling pauses when `document.hidden === true`.
- Forms have labels and controls expose meaningful accessible names.
- Drag activation uses a pointer distance threshold to reduce accidental drags.
- The layout remains usable at mobile widths, including narrow 375px viewports.

## Assignment limitations / trade-offs

The supplied public APIs are mock APIs. They do not provide a persistent SprintDesk task backend, websocket notifications, or real team/project entities. This project keeps those product behaviors on the client and documents the boundary rather than pretending the mock API persists them.

## Submission checklist

- [ ] Public GitHub repository
- [ ] Live deployment
- [ ] README and architecture notes
- [ ] API documentation
- [ ] Screen recording demonstrating login, board, drag/drop, task drawer, analytics, notifications, and theme switch
- [ ] `npm run test` passes
- [ ] Lighthouse performance/accessibility checked after deployment
