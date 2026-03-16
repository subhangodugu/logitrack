# 🖥 LogiTrack Backend

Spring Boot REST API for the LogiTrack logistics management system.

## Tech Stack

- **Java 17** + **Spring Boot 3.2**
- **Spring Data JPA** + **Hibernate**
- **MySQL 8.0** — auto-creates database and tables
- **Maven** — dependency management

## Setup

### Prerequisites

- Java 17+
- MySQL 8.0 running on `localhost:3306`

### Database Configuration

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/logitrack?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=password
```

### Run

```bash
cd backend

# Windows
mvnw.cmd spring-boot:run

# Mac/Linux
./mvnw spring-boot:run
```

Server starts at **http://localhost:8080**

## Project Structure

```
src/main/java/com/logitrack/
├── LogitrackApplication.java   — Main Spring Boot entry point
├── CorsConfig.java             — CORS for frontend on port 3000
├── controller/
│   ├── AuthController.java     — Login & Register (POST /api/auth/*)
│   ├── CargoController.java    — CRUD for cargo (POST/PUT/DELETE/GET /api/cargo/*)
│   ├── CustomerController.java — Tracking endpoints (GET /api/customer/*)
│   ├── DriverController.java   — CRUD for drivers (POST/PUT/DELETE/GET /api/driver/*)
│   └── NotificationController.java — Notification endpoints (/api/notification/*)
├── entity/
│   ├── Cargo.java              — Shipment entity (id, content, size, destination, status, driverId)
│   ├── Driver.java             — Driver entity (id, name, email, phone, licenseNumber, vehicleType)
│   ├── Notification.java       — Notification entity (id, message, type, read, recipient)
│   └── User.java               — User entity (id, username, password, email, name, role)
├── repository/                 — JPA repositories for each entity
└── service/
    ├── CargoService.java       — Business logic + auto-notifications on status change
    ├── DriverService.java      — Driver CRUD logic
    └── NotificationService.java— Notification management
```

## API Summary

| Module         | Base Path            | Methods                   |
|----------------|----------------------|---------------------------|
| Auth           | `/api/auth`          | `POST /login`, `POST /register` |
| Cargo          | `/api/cargo`         | `POST /create`, `PUT /update/{id}`, `DELETE /delete/{id}`, `PUT /assign/{cId}/driver/{dId}`, `GET /all`, `GET /{id}` |
| Driver         | `/api/driver`        | `POST /add`, `PUT /update/{id}`, `DELETE /delete/{id}`, `GET /{id}`, `GET /all` |
| Customer       | `/api/customer`      | `GET /track/{id}`, `GET /status/{id}`, `GET /my-cargo?email=` |
| Notifications  | `/api/notification`  | `POST /send`, `GET /all`, `PUT /read/{id}`, `PUT /read-all`, `DELETE /delete/{id}`, `GET /unread-count` |

## Key Features

- **Auto-notifications** — When cargo is created, updated, or assigned, the customer gets a notification automatically
- **CORS enabled** — Configured for `http://localhost:3000` with credentials support
- **Hibernate DDL** — Tables are auto-created/updated on startup (`spring.jpa.hibernate.ddl-auto=update`)
