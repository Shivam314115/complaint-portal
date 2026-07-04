# Complaint Management Portal

Full-stack complaint management portal with an Angular frontend and a Spring Boot backend.

## Project Structure

```text
complaintPortal/
├── backend/   # Spring Boot REST API
└── frontend/  # Angular web app
```

## Requirements

- JDK 21 or newer
- Node.js 22.22.3 or newer
- MySQL or MariaDB

## Backend

```bash
cd backend
./gradlew bootRun
```

The API starts on `http://localhost:8080`.

Configure local values with environment variables when needed:

```bash
export DB_PASSWORD='your-database-password'
export JWT_SECRET='replace-with-a-long-random-secret'
export CORS_ALLOWED_ORIGINS='http://localhost:4300,http://127.0.0.1:4300'
```

## Frontend

```bash
cd frontend
npm ci
npx -y node@22.22.3 node_modules/@angular/cli/bin/ng serve --host 0.0.0.0 --port 4300
```

Open `http://localhost:4300/`.

The frontend calls the backend on the same hostname used in the browser. For example, opening `http://<your-lan-ip>:4300/` calls `http://<your-lan-ip>:8080/api`.

## Verification

```bash
cd backend
./gradlew test
```

```bash
cd frontend
npx -y node@22.22.3 node_modules/@angular/cli/bin/ng build
```
