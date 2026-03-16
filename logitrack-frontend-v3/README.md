# 🎨 LogiTrack Frontend

React single-page application for the LogiTrack logistics management system with a premium dark gold theme.

## Tech Stack

- **React 18** — UI library
- **React Router 6** — Client-side routing
- **Axios** — HTTP client with interceptors
- **Vanilla CSS** — Custom dark industrial gold theme
- **Google Fonts** — DM Sans + Bebas Neue

## Setup

### Prerequisites

- Node.js 18+
- Backend running on `http://localhost:8080`

### Install & Run

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm start
```

App starts at **http://localhost:3000**

> The dev server proxies `/api/*` requests to `http://localhost:8080` automatically.

## Project Structure

```
src/
├── App.js                — Routes for Admin, Driver, Customer portals
├── index.js              — React entry point
├── index.css             — Global dark gold theme (CSS variables, components)
├── auth.js               — localStorage helpers (saveUser, getUser, logout)
├── api/
│   └── api.js            — Axios instance with interceptors + all API calls
├── components/
│   ├── Layout.jsx        — Sidebar navigation + user card + logout
│   ├── ProtectedRoute.jsx— Role-based route guard
│   └── Toast.jsx         — Auto-dismiss toast notification
└── pages/
    ├── LoginPage.jsx           — Login form with role indicators
    ├── RegisterPage.jsx        — Registration with role picker (Admin/Driver/Customer)
    ├── AdminDashboard.jsx      — Stats overview + system modules + recent cargo
    ├── CargoPage.jsx           — CRUD table for cargo + assign-to-driver modal
    ├── DriversPage.jsx         — CRUD grid for drivers with vehicle icons
    ├── TrackPage.jsx           — 3-tab tracking (trackCargo, getStatus, getByEmail)
    ├── NotificationsPage.jsx   — Send/read/delete notifications with type badges
    ├── DriverDashboard.jsx     — Driver's assigned deliveries + status update buttons
    ├── DriverDeliveries.jsx    — Filterable delivery list (All/Pending/Transit/Delivered)
    ├── CustomerDashboard.jsx   — Quick track + shipment list with progress stepper
    └── CustomerMyShipments.jsx — All shipments for the logged-in customer
```

## Role-Based Routing

| Role       | Routes                                                     |
|------------|-------------------------------------------------------------|
| **ADMIN**  | `/admin/dashboard`, `/admin/cargo`, `/admin/drivers`, `/admin/track`, `/admin/notifications` |
| **DRIVER** | `/driver/dashboard`, `/driver/deliveries`, `/driver/notifications` |
| **CUSTOMER** | `/customer/dashboard`, `/customer/track`, `/customer/my-cargo` |

## Design System

The CSS uses custom properties defined in `index.css`:

| Variable      | Value           | Usage                |
|---------------|-----------------|----------------------|
| `--bg`        | `#0a0a0f`       | Page background      |
| `--bg2`       | `#12121a`       | Cards, sidebar       |
| `--bg3`       | `#1a1a26`       | Inputs, nested cards |
| `--gold`      | `#f0b429`       | Primary accent       |
| `--gold2`     | `#ffd166`       | Hover accent         |
| `--text`      | `#e8e8f0`       | Primary text         |
| `--text-dim`  | `#7a7a9a`       | Secondary text       |
| `--green`     | `#22c55e`       | Delivered / Customer |
| `--blue`      | `#3b82f6`       | In Transit / Driver  |
| `--red`       | `#ef4444`       | Danger / Unread      |
| `--orange`    | `#f97316`       | Pending              |

## API Integration

All API calls go through `src/api/api.js` which creates an axios instance with:
- **Base URL**: `/api` (proxied to backend)
- **Timeout**: 15 seconds
- **Error interceptor**: Logs network errors, auto-redirects to login on 401
