# AccessHub – Frontend-only RBAC Demo

A Next.js App Router + TypeScript + Tailwind CSS demo for authentication and dynamic role-based access control. It uses local mock data only; it does **not** call or connect to any backend.

## Requirements

- Node.js 20.9.0 or newer
- npm

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3001.

## Demo accounts

All demo accounts use the password `Password@123`.

| Role | Email |
|---|---|
| SUPER_ADMIN | super_admin@demo.com |
| ADMIN | admin@demo.com |
| EMPLOYEE | employee@demo.com |
| DESIGNER | designer@demo.com |
| TESTER | tester@demo.com |

Use the account selector in the top bar to switch between active demo users. The selected session is stored in browser storage. Other mock changes live in memory and reset after a full refresh.

## Modules

- Login, remember-me session, forgot-password demo, logout
- Dashboard summaries, task status, role distribution, recent users and activity
- User list, search/filter, create/edit/details, multiple role assignment, delete with required reason
- Role list, create/edit/details, permission assignment, system-role protections
- Permission catalogue grouped by resource and user-level GRANT/DENY overrides with optional expiry
- Task list, search/filter, create/edit/details/delete, status and frontend-only priority
- Responsive sidebar, collapsible desktop navigation, mobile navigation, global search, activity notifications, profile menu
- Mock permission-aware navigation and action visibility

## Permission evaluation

1. Union permissions from all assigned roles.
2. Ignore overrides whose `expires_at` is at or before the current time.
3. Apply active user overrides: DENY removes a permission; GRANT adds it.
4. Anything not granted is denied.

This is only a frontend demonstration. Frontend checks are not a security boundary. The backend must independently enforce every permission when integration is added.

## Validation commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Notes / limitations

- This project is intentionally disconnected from the backend. Services operate on the in-memory mock store.
- Mock CRUD operations are local to the current browser session and reset after refresh, except the selected demo login.
- Forgot password only validates whether a demo account exists; it does not send email or reset a password.
- Task priority and user status are frontend-only fields.
- No automated end-to-end browser tests are included.
\n\n### User role and permission assignment\nThe Create User form supports multiple existing roles, inline creation of a new role with default permissions, and user-specific GRANT/DENY overrides with optional expiry. These are mock-only frontend operations; no backend API is called.\n