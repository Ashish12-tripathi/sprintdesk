# SprintDesk Architecture

## High-level flow

```text
Login -> Auth Store -> Protected Router -> App Layout
                                      |
                         +------------+------------+
                         |            |            |
                       Board      Analytics   Notifications
                         |            |            |
                     Zustand      derived       Zustand
                         |            |            |
                      dnd-kit     Recharts     polling
```

## State boundaries

**TanStack Query:** server/API state such as task fetching, notification polling, caching, loading and errors.

**Zustand:** client-owned state such as normalized board arrangement, notification read state, theme and authentication references.

## Authentication

Access token stays in module memory. Refresh token is persisted locally. Axios attaches the access token and refreshes after a 401. A shared refresh promise prevents multiple simultaneous refresh calls.

## Board normalization

JSONPlaceholder todos are transformed into the domain-specific `Task` type because the assignment requires fields that the public todo API does not provide.

## Drag and drop

`@dnd-kit/core` and `@dnd-kit/sortable` provide drag events and sortable cards. Cross-column movement changes task status; same-column movement changes ordering. Zustand persistence keeps the board after reload.

## Analytics

Charts receive derived data from current Zustand board state, so board changes update analytics without hardcoded totals.

## Notifications

JSONPlaceholder posts are polled. A post ID is treated as notification identity. New IDs are inserted into the persisted store. The Visibility API pauses polling while the browser tab is hidden.
