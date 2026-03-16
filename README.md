# 🚚 LogiTrack — Logistics Management System

A full-stack logistics management platform built with **Spring Boot** (backend) and **React** (frontend) for managing cargo shipments, drivers, and real-time delivery tracking.

![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green?logo=springboot)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue?logo=mysql)

---

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Endpoints](#-api-endpoints)
- [Role-Based Access](#-role-based-access)
- [Team Contributions](#-team-contributions)

---

## ✨ Features

- **Multi-Role Authentication** — Admin, Driver, and Customer portals with role-based routing
- **Cargo Management** — Full CRUD operations for creating, updating, deleting, and assigning cargo
- **Driver Management** — Add, update, and manage delivery drivers with vehicle info
- **Real-Time Tracking** — Track cargo status with a visual progress indicator (Pending → In Transit → Delivered)
- **Notification System** — Send, read, and manage system-wide notifications with unread counts
- **Customer Portal** — Customers can track shipments by ID or view all their shipments by email
- **Driver Portal** — Drivers can view assigned deliveries and update cargo status
- **Dark Gold UI** — Premium dark industrial theme with gold accents

---

## 🏗 Architecture

```
┌─────────────────────┐         ┌─────────────────────┐
│   React Frontend    │  HTTP   │  Spring Boot Backend │
│   (Port 3000)       │────────▶│  (Port 8080)         │
│                     │  /api/* │                      │
│  • Login/Register   │◀────────│  • REST Controllers  │
│  • Admin Dashboard  │         │  • JPA Repositories  │
│  • Driver Portal    │         │  • Service Layer     │
│  • Customer Portal  │         │  • MySQL Database    │
└─────────────────────┘         └─────────────────────┘
```

---

## 🛠 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, React Router 6, Axios     |
| Backend    | Java 17, Spring Boot 3.2, Spring Data JPA |
| Database   | MySQL 8.0                           |
| Styling    | Vanilla CSS (Dark Gold Theme)       |
| Fonts      | DM Sans, Bebas Neue (Google Fonts)  |

---

## 📂 Project Structure

```
logtrack/
├── logitrack-backend-v3/
│   └── backend/
│       ├── pom.xml
│       └── src/main/java/com/logitrack/
│           ├── LogitrackApplication.java
│           ├── CorsConfig.java
│           ├── controller/
│           │   ├── AuthController.java
│           │   ├── CargoController.java
│           │   ├── CustomerController.java
│           │   ├── DriverController.java
│           │   └── NotificationController.java
│           ├── entity/
│           │   ├── Cargo.java
│           │   ├── Driver.java
│           │   ├── Notification.java
│           │   └── User.java
│           ├── repository/
│           │   ├── CargoRepository.java
│           │   ├── DriverRepository.java
│           │   ├── NotificationRepository.java
│           │   └── UserRepository.java
│           └── service/
│               ├── CargoService.java
│               ├── DriverService.java
│               └── NotificationService.java
│
├── logitrack-frontend-v3/
│   └── frontend/
│       ├── package.json
│       ├── public/index.html
│       └── src/
│           ├── App.js
│           ├── index.js
│           ├── index.css
│           ├── auth.js
│           ├── api/api.js
│           ├── components/
│           │   ├── Layout.jsx
│           │   ├── ProtectedRoute.jsx
│           │   └── Toast.jsx
│           └── pages/
│               ├── LoginPage.jsx
│               ├── RegisterPage.jsx
│               ├── AdminDashboard.jsx
│               ├── CargoPage.jsx
│               ├── DriversPage.jsx
│               ├── TrackPage.jsx
│               ├── NotificationsPage.jsx
│               ├── DriverDashboard.jsx
│               ├── DriverDeliveries.jsx
│               ├── CustomerDashboard.jsx
│               └── CustomerMyShipments.jsx
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Java 17+** — [Download](https://adoptium.net/)
- **MySQL 8.0** — [Download](https://dev.mysql.com/downloads/)
- **Node.js 18+** — [Download](https://nodejs.org/)
- **Maven** (bundled with the project via `mvnw`)

### 1. Database Setup

```sql
-- MySQL will auto-create the database, but ensure MySQL is running on port 3306
-- Default credentials (configured in application.properties):
--   Username: root
--   Password: password
```

### 2. Start the Backend

```bash
cd logitrack-backend-v3/backend

# On Windows
mvnw.cmd spring-boot:run

# On Mac/Linux
./mvnw spring-boot:run
```

The backend will start on **http://localhost:8080**

### 3. Start the Frontend

```bash
cd logitrack-frontend-v3/frontend

# Install dependencies (first time only)
npm install

# Start the dev server
npm start
```

The frontend will start on **http://localhost:3000**

### 4. Open the App

Navigate to **http://localhost:3000** → You'll see the login page.

---

## 📡 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint            | Description             |
|--------|---------------------|-------------------------|
| POST   | `/api/auth/register`| Register a new user     |
| POST   | `/api/auth/login`   | Login with credentials  |

### Cargo (`/api/cargo`)

| Method | Endpoint                              | Description              |
|--------|---------------------------------------|--------------------------|
| POST   | `/api/cargo/create`                   | Create new cargo         |
| PUT    | `/api/cargo/update/{id}`              | Update cargo details     |
| DELETE | `/api/cargo/delete/{id}`              | Delete cargo             |
| PUT    | `/api/cargo/assign/{cargoId}/driver/{driverId}` | Assign driver to cargo |
| GET    | `/api/cargo/all`                      | Get all cargo            |
| GET    | `/api/cargo/{id}`                     | Get cargo by ID          |

### Driver (`/api/driver`)

| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| POST   | `/api/driver/add`         | Add a new driver     |
| PUT    | `/api/driver/update/{id}` | Update driver info   |
| DELETE | `/api/driver/delete/{id}` | Delete a driver      |
| GET    | `/api/driver/{id}`        | Get driver by ID     |
| GET    | `/api/driver/all`         | Get all drivers      |

### Customer (`/api/customer`)

| Method | Endpoint                          | Description                |
|--------|-----------------------------------|----------------------------|
| GET    | `/api/customer/track/{cargoId}`   | Full tracking info         |
| GET    | `/api/customer/status/{cargoId}`  | Quick status check         |
| GET    | `/api/customer/my-cargo?email=`   | All cargo by customer email|

### Notifications (`/api/notification`)

| Method | Endpoint                          | Description              |
|--------|-----------------------------------|--------------------------|
| POST   | `/api/notification/send`          | Send a notification      |
| GET    | `/api/notification/all`           | Get all notifications    |
| PUT    | `/api/notification/read/{id}`     | Mark one as read         |
| PUT    | `/api/notification/read-all`      | Mark all as read         |
| DELETE | `/api/notification/delete/{id}`   | Delete a notification    |
| GET    | `/api/notification/unread-count`  | Get unread count         |

---

## 🔐 Role-Based Access

| Role       | Dashboard Route        | Capabilities                                              |
|------------|------------------------|-----------------------------------------------------------|
| **ADMIN**  | `/admin/dashboard`     | Full access — manage cargo, drivers, tracking, notifications |
| **DRIVER** | `/driver/dashboard`    | View assigned deliveries, update cargo status              |
| **CUSTOMER** | `/customer/dashboard`| Track shipments, view delivery progress                    |

---

## 👥 Team Contributions

| Team Member        | Module                  | Key Functions                                          |
|--------------------|-------------------------|--------------------------------------------------------|
| **Charanya**       | Cargo Controller        | `createCargo()`, `updateCargo()`, `deleteCargo()`, `assignCargoToDriver()` |
| **Bhavana**        | Cargo Service/Repository| `saveCargo()`, `findCargoById()`, `findAllCargo()`     |
| **Suma & Triveni** | Driver Management       | `addDriver()`, `updateDriver()`, `deleteDriver()`, `getDriverById()`, `getAllDrivers()` |
| **Jaya**           | Customer Tracking       | `trackCargo()`, `getCargoStatus()`, `getCustomerCargo()` |
| **Sujani**         | Notification System     | `sendNotification()`, `markAsRead()`, `getUnreadCount()` |

---

## 📄 License

This project is for educational purposes.
