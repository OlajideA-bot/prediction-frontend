# prediction-frontend

A React frontend for the PredictIQ prediction API. Supports phone-number + PIN authentication and displays football predictions across several categories.

## Stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
- [React Router v7](https://reactrouter.com/) for client-side routing
- [Axios](https://axios-http.com/) for API requests

## Running locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

Set the API base URL in `.env`:

```
VITE_API_URL=https://prediction-api-jdkd.onrender.com
```

## Auth

The backend accepts a phone number and PIN. Accounts are stored in memory and reset on server restart, so re-register if login stops working after a period of inactivity.

1. Register at `/register`
2. Log in at `/login` — the JWT is stored in `localStorage` under the key `token`
3. The axios client attaches it automatically as an `Authorization: Bearer` header

## Routes

| Path | Auth required | Source |
|------|--------------|--------|
| `/` | Yes | `GET /api/prediction/general/` |
| `/today` | Yes | `GET /api/prediction/general/today/` |
| `/vip` | Yes | `GET /api/prediction/general/vip/` |
| `/accumulator` | Yes | `GET /api/prediction/accumulator/` |
| `/bet-of-day` | Yes | `GET /api/prediction/bet_of_day/` |

The public predictions view (`/`) does not require authentication from the API side but is behind the login wall in this UI. Remove the `ProtectedRoute` wrapper in `App.jsx` if you want it accessible before login.

## Notes

The API runs on Render's free tier and sleeps after inactivity. The first request after a dormant period can take up to 60 seconds. The UI shows a warning banner during the initial load.
