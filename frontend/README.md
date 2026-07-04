# Complaint Management Portal Frontend

Angular frontend for the Complaint Management Portal.

## Requirements

- Node.js 22.22.3 or newer
- Backend running on port `8080`

The expected Node version is also recorded in:

```text
.nvmrc
```

## Install Dependencies

```bash
npm ci
```

## Development Server

From the `frontend` directory:

```bash
npx -y node@22.22.3 node_modules/@angular/cli/bin/ng serve --host 0.0.0.0 --port 4300
```

Open:

```text
http://localhost:4300/
```

For LAN testing, open the app with your machine IP, for example:

```text
http://<your-lan-ip>:4300/
```

## API Configuration

The frontend API base URL is configured in:

```text
src/environments/environment.ts
```

Current value:

```ts
export const environment = {
  apiUrl: `http://${globalThis.location.hostname}:8080/api`
};
```

This means the frontend calls the backend on the same hostname used in the browser. If the app is opened at `http://localhost:4300/`, API calls go to `http://localhost:8080/api`. If it is opened at `http://<your-lan-ip>:4300/`, API calls go to `http://<your-lan-ip>:8080/api`.

## Features

- User login and registration.
- Password visibility toggle.
- User complaint creation.
- User complaint listing.
- Edit and delete for user complaints while status is `OPEN`.
- Locked complaint display after admin assignment or processing.
- Admin complaint console.
- Admin assignment and status updates.
- Status and priority badges.
- Minimal UI using the San Francisco/system font stack.

## Build

```bash
npx -y node@22.22.3 node_modules/@angular/cli/bin/ng build
```

The production build is written to:

```text
dist/frontend
```

## Unit Tests

```bash
npx -y node@22.22.3 node_modules/@angular/cli/bin/ng test --watch=false
```

## Notes

- The frontend expects JWT authentication from the backend.
- Admin users cannot be created from the frontend.
- Users see assigned admins by full name, not email.
- Users cannot edit or delete complaints after the complaint leaves `OPEN`.
