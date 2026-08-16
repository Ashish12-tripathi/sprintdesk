# SprintDesk API Documentation

## DummyJSON authentication

### POST `/auth/login`

Request body:

```json
{
  "username": "emilys",
  "password": "emilyspass",
  "expiresInMins": 30
}
```

Returns a user object plus `accessToken` and `refreshToken`.

### GET `/auth/me`

Requires `Authorization: Bearer <accessToken>`. Used to validate the current session.

### POST `/auth/refresh`

Request body:

```json
{
  "refreshToken": "<refresh-token>",
  "expiresInMins": 30
}
```

Returns replacement access/refresh tokens.

## JSONPlaceholder tasks

### GET `/todos?_limit=30`

The first 30 todos are fetched and normalized into the SprintDesk `Task` domain model.

## JSONPlaceholder notifications

### GET `/posts?_limit=5`

Polled periodically. A previously unseen post ID becomes a new SprintDesk notification.

## Why there is no CRUD API for tasks

The assignment supplies public mock APIs rather than a persistent SprintDesk backend. Task create/edit/delete/reorder operations are therefore handled by the Zustand store and persisted to localStorage. This keeps the app deterministic and demonstrates the requested frontend state architecture without inventing an unsupported backend.
