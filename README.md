# Exam Room Allocation System (ExamGrid)

[![Node.js](https://img.shields.io/badge/Node.js-22.x-green.svg)](https://nodejs.org) [![Express](https://img.shields.io/badge/Express-5.x-blue.svg)](https://expressjs.com) [![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org) [![React](https://img.shields.io/badge/React-19.x-61DAFB.svg)](https://react.dev) [![MongoDB](https://img.shields.io/badge/MongoDB-Database-green.svg)](https://www.mongodb.com) [![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> ExamGrid is a full-stack examination management platform that automates exam scheduling and room allocation for academic institutions. It helps students find their personalized exam venues and enables staff and administrators to manage examinations and user accounts.

## Overview

The Exam Room Allocation System addresses the problem of students physically searching for their allocated examination rooms or relying on static PDF schedules. ExamGrid provides personalized exam information, including course details, date, time, exam type, room, and room location.

The application supports three main roles: students, staff, and administrators. Students can register, sign in, search their examinations, filter upcoming or completed papers, and manage profile-change requests. Staff members can create, edit, and delete examinations and allocate index-number ranges to rooms. Administrators can manage students and staff accounts and approve student profile-change requests.

The system uses JWT authentication stored in HTTP-only cookies, role-based route protection, request validation, password hashing, email-based password recovery, centralized error handling, rate limiting, and Swagger documentation.

## Live Demo

- **Application:** [ExamGrid](https://exam-grid-ten.vercel.app)
- **API:** [Backend API](https://exam-room-allocation.onrender.com)
- **API Documentation:** [Swagger Documentation](https://exam-room-allocation.onrender.com/api-docs)

## Screenshots

### Student Login

![Student Login](./screenshots/ExamGrid-Student-Login.png)

### Student Dashboard

![Student Dashboard](./screenshots/ExamGrid-Student-Dashboard.png)

### Staff Dashboard

![Staff Dashboard](./screenshots/ExamGrid-Staff-Dashboard.png)

### Assign New Exam

![Assign New Exam](./screenshots/Assign-New-Exam.png)

### Administrator Dashboard

![Administrator Dashboard](./screenshots/ExamGrid-Admin-Dashboard.png)

### Password Recovery

![Forgot and Reset Password](./screenshots/ExamGrid-Forgot-Password.png)

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [API Documentation](#api-documentation)
- [Authentication and Security](#authentication-and-security)
- [Application Workflow](#application-workflow)
- [Database Design](#database-design)
- [Testing](#testing)
- [Deployment](#deployment)
- [Available Scripts](#available-scripts)
- [Future Improvements](#future-improvements)
- [Contributions](#contributions)
- [Author](#author)
- [License](#license)

---

# Features

ExamGrid provides functionality for three main user roles: students, staff, and administrators.

## Authentication and Authorization

- Separate student, staff, and administrator login flows.
- Student self-registration.
- Administrator-controlled staff registration.
- JWT authentication using HTTP-only cookies.
- Forgot-password and reset-password workflows.
- Password hashing with bcrypt.
- Role-based access control for protected API routes.
- Secure logout for every user role.

## Student Features

- Search examinations using course code or course title.
- Filter examinations by status, exam type, and viewing period.
- View upcoming, ongoing, and completed examinations.
- View exam date, start time, end time, and exam type.
- View the assigned room and room location based on index-number ranges.
- Update supported profile information.
- Submit a request to change the index number, department, program, or level.
- View and use the student profile page.
- Recover a forgotten password through email.

## Staff Features

- View staff details on the profile page.
- Create examinations with course, department, program, level, date, time, and exam type.
- Allocate one or more index-number ranges to rooms and locations.
- View examinations created by the authenticated staff member.
- Search and filter posted examinations.
- Edit existing examination details.
- Delete examinations.

## Administrator Features

- View platform student and staff accounts.
- View individual student or staff details.
- Update staff account information.
- Delete staff or student accounts.
- Review pending student profile-change requests.
- Approve edit requests and apply the updated student details.
- Register staff accounts.

## System Features

- Dynamic exam-status calculation as upcoming, ongoing, or completed.
- Personalized results based on the student's department, program, level, and index number.
- Rate limiting on authentication and password-recovery endpoints.
- Centralized API validation and error handling.
- Interactive Swagger/OpenAPI documentation.
- Secure CORS configuration and HTTP security headers.

---

# Technology Stack

The project uses the following technologies and services.

## Frontend

| Technology              | Purpose                                    |
| ----------------------- | ------------------------------------------ |
| React                   | User interface development                 |
| JavaScript (ES Modules) | Frontend application logic                 |
| Vite                    | Development server and production bundling |
| TanStack Router         | Client-side routing and route loaders      |
| TanStack Query          | Server-state and API data management       |
| Axios                   | HTTP communication with the backend        |
| Day.js                  | Date and time formatting and calculations  |
| React Toastify          | Application toast notifications            |
| Lucide React            | Interface icons                            |

## Backend

| Technology            | Purpose                                    |
| --------------------- | ------------------------------------------ |
| Node.js               | JavaScript runtime environment             |
| Express.js            | Backend framework and REST API development |
| MongoDB               | NoSQL database                             |
| Mongoose              | MongoDB schemas and database operations    |
| JSON Web Tokens (JWT) | User authentication                        |
| bcryptjs              | Password hashing                           |
| Express Validator     | Request validation                         |
| Brevo                 | Email delivery service                     |
| Helmet                | HTTP security headers                      |
| CORS                  | Cross-origin request configuration         |
| Express Rate Limit    | Endpoint abuse and brute-force protection  |

## Development and Documentation

| Technology        | Purpose                      |
| ----------------- | ---------------------------- |
| Git               | Version control              |
| GitHub            | Source code hosting          |
| Swagger / OpenAPI | REST API documentation       |
| ESLint            | Frontend code quality checks |
| Vercel            | Frontend deployment          |
| Render            | Backend deployment           |

---

# System Architecture

ExamGrid follows a **layered full-stack architecture** with a React frontend and an Express REST API.

Its major components include:

- **Presentation Layer:** React pages provide role-specific interfaces for students, staff, and administrators.
- **Routing Layer:** TanStack Router manages frontend navigation, layouts, loaders, and search parameters.
- **API Layer:** Express routes expose versioned endpoints under `/api/v1`.
- **Authentication Middleware:** JWT verification and role checks protect student, staff, and administrator resources.
- **Controller Layer:** Controllers coordinate requests and response handling.
- **Service Layer:** Services implement exam allocation, authentication, account management, and profile-request business logic.
- **Validation Layer:** Express Validator schemas validate incoming request data.
- **Data Access Layer:** Mongoose models and MongoDB store users, examinations, and edit-detail requests.
- **Documentation Layer:** Swagger UI serves the OpenAPI document from `/api-docs`.

The frontend sends credential-enabled requests to the backend with Axios. The backend validates requests, applies role authorization, performs database operations, and returns structured responses.

---

# Project Structure

```text
exam-room-allocation-system/
│
├── client/                         # React frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── routes/
│   │   │   ├── Admin/
│   │   │   ├── Staff/
│   │   │   └── Student/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── routeTree.jsx
│   ├── .env
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # Express backend
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── docs/
│   │   │   └── swagger.yaml
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── exams/
│   │   │   ├── staff/
│   │   │   └── student/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── app.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
├── screenshots/
├── .gitignore
├── README.md
└── LICENSE
```

---

# Prerequisites

Ensure the following are available before setting up the project:

- Node.js v22 or later.
- npm v10 or later.
- Git.
- A MongoDB database or MongoDB Atlas connection string.
- A Brevo account and API credentials for password-reset emails.
- A deployed or local frontend origin for CORS configuration.

---

# Installation

## 1. Clone the Repository

```bash
git clone https://github.com/kelvin-agyeman/exam-room-allocation-system.git
```

## 2. Navigate to the Project Directory

```bash
cd exam-room-allocation-system
```

## 3. Install Backend Dependencies

```bash
cd server
npm install
```

## 4. Install Frontend Dependencies

Open another terminal from the project root, then run:

```bash
cd client
npm install
```

## 5. Configure Environment Variables

Create the required `.env` files and provide the credentials and configuration values described in [Environment Variables](#environment-variables).

## 6. Run the Application

Start the backend and frontend using the commands in [Running the Project](#running-the-project).

---

# Environment Variables

Create a `.env` file inside the `server/` directory.

```env
# Application
NODE_ENV=development
PORT=5000

# Database
MONGO_URL=

# Authentication
JWT_SECRET=
COOKIE_SECRET=
JWT_LIFETIME=1d

# Frontend URL
CLIENT_URL=

# Email - Brevo
BREVO_API_KEY=
BREVO_SENDER_EMAIL=
```

Create a `.env` file inside the `client/` directory for production builds:

```env
VITE_API_URL=
```

### Environment Variable Reference

| Variable             | Description                                                          | Required                |
| -------------------- | -------------------------------------------------------------------- | ----------------------- |
| `VITE_API_URL`       | Base URL of the deployed backend API used by the production frontend | Yes in production       |
| `NODE_ENV`           | Application environment (`development` or `production`)              | Yes                     |
| `PORT`               | Port used by the backend server                                      | Yes, defaults to `5000` |
| `MONGO_URL`          | MongoDB connection string                                            | Yes                     |
| `JWT_SECRET`         | Secret used to sign and verify JWTs                                  | Yes                     |
| `COOKIE_SECRET`      | Secret used to sign and verify authentication cookies                | Yes                     |
| `JWT_LIFETIME`       | JWT expiry duration, such as `1d`                                    | Yes                     |
| `CLIENT_URL`         | Frontend origin allowed by CORS and used in password-reset links     | Yes                     |
| `BREVO_API_KEY`      | Brevo API key used for password-reset emails                         | Yes, for email features |
| `BREVO_SENDER_EMAIL` | Verified sender email address used by Brevo                          | Yes, for email features |

> Replace every placeholder with actual credentials locally. Never commit real database credentials, JWT or cookie secrets, or email API keys.

---

# Running the Project

Run the backend and frontend in separate terminals.

## Backend

From the `server/` directory:

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

The backend uses port `5000` by default.

## Frontend

From the `client/` directory:

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

The Vite frontend normally runs at `http://localhost:5173`.

---

# API Documentation

The backend API is documented using Swagger / OpenAPI.

## Development

```text
http://localhost:5000/api-docs
```

## Production

```text
https://exam-room-allocation.onrender.com/api-docs
```

**Deployed documentation:** [Swagger Documentation](https://exam-room-allocation.onrender.com/api-docs)

**API base URL:** [Backend API](https://exam-room-allocation.onrender.com)

### Main API Modules

| Module         | Description                                                                          |
| -------------- | ------------------------------------------------------------------------------------ |
| Authentication | Student, staff, and administrator registration, login, logout, and password recovery |
| Students       | Current student data, profile updates, and profile-change requests                   |
| Staff          | Staff profile data and staff-owned examination management                            |
| Examinations   | Exam retrieval, filtering, creation, updates, and deletion                           |
| Administration | Student and staff management plus edit-request approval                              |

---

# Authentication and Security

ExamGrid uses JWT-based authentication and role-based authorization to protect application resources.

Implemented security mechanisms include:

- Password hashing with bcrypt.
- JWT authentication with tokens stored in HTTP-only cookies.
- Separate role checks for students, staff, and administrators.
- Express Validator request schemas.
- Password-reset tokens with expiration.
- Centralized request and error handling.
- CORS configuration for the configured frontend origin.
- Credentials-enabled frontend Axios requests.
- Helmet middleware for secure HTTP headers.
- Rate limiting on authentication and password-recovery endpoints.
- Production-only secure and cross-site cookie settings.

---

# Application Workflow

## Student Exam Lookup

1. The student registers or signs in.
2. The server issues a role-specific JWT in an HTTP-only cookie.
3. The student opens the dashboard.
4. The backend matches the student's department, program, level, and index number.
5. The system finds examinations containing the student's index number in a room-allocation range.
6. The system calculates the exam status from the date and time.
7. The dashboard displays the room, room location, and matching exam status.

## Staff Exam Management

1. An administrator registers the staff account.
2. The staff member signs in.
3. The staff member creates an exam and adds room-allocation ranges.
4. The backend validates and stores the examination.
5. The staff member can search, filter, edit, or delete owned examinations.

## Student Profile Change

1. A student submits an edit-details request with a reason.
2. The request is stored with a pending status.
3. An administrator views pending requests.
4. The administrator approves the request.
5. The student's index number, department, program, or level is updated.

---

# Database Design

ExamGrid uses **MongoDB** for data storage and **Mongoose** for schema definition and database operations.

### Main Collections

- **Students:** Identity, authentication, academic details, password-reset fields, and timestamps.
- **Staff:** Staff identity, login information, account details, and timestamps.
- **Admins:** Administrator identity and authentication details.
- **Exams:** Course details, academic filters, date and time, exam type, room allocations, creator, status, and timestamps.
- **Edit Details Requests:** Requested student profile changes, reason, status, and timestamps.

### Relationships

- A staff member can create and manage multiple examinations.
- An examination references the staff member that created it.
- An edit-details request references the student that submitted it.
- Room allocations are embedded in examination documents.
- Student exam lookup is determined through department, program, level, and index-number range matches.

---

# Testing

The application can be evaluated through functional checks of its main modules and workflows.

### Testing Areas

- **UI Testing:** Student, staff, and administrator forms, navigation, dashboards, and route behavior.
- **Database Testing:** User, exam, and edit-request creation and updates.
- **Authentication Testing:** Login, logout, cookie handling, password recovery, and role protection.
- **Allocation Testing:** Index-number range matching, room selection, and exam status calculations.
- **Integration Testing:** Communication between React, Express, MongoDB, and Brevo.
- **System Testing:** Complete registration, exam creation, student lookup, edit-request, and approval workflows.

### API Testing

Postman or another API client can be used to send requests to the backend endpoints and inspect responses.

The repository does not currently define an automated test script in `server/package.json`. Add an automated framework and test commands as the test suite is implemented.

---

# Deployment

The application components can be deployed using the following platforms:

| Component | Platform      | URL                                                      |
| --------- | ------------- | -------------------------------------------------------- |
| Frontend  | Vercel        | [ExamGrid](https://exam-grid-ten.vercel.app)             |
| Backend   | Render        | [Backend API](https://exam-room-allocation.onrender.com) |
| Database  | MongoDB Atlas | Hosted MongoDB database                                  |

### Deployment Notes

- Configure production environment variables in the relevant hosting dashboards.
- Set `CLIENT_URL` to the deployed frontend origin.
- Set `VITE_API_URL` to the deployed backend API origin.
- Use HTTPS in production so secure, HTTP-only, cross-site cookies work correctly.
- Configure a verified sender email address and Brevo API key for password recovery.
- Ensure the hosting database allows connections from the deployed backend.

---

# Available Scripts

## Backend

| Command       | Description                     |
| ------------- | ------------------------------- |
| `npm run dev` | Starts the backend with Nodemon |
| `npm start`   | Starts the backend server       |

## Frontend

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the Vite development server    |
| `npm run build`   | Creates the production frontend build |
| `npm run lint`    | Runs ESLint                           |
| `npm run preview` | Serves the production build locally   |

See `client/package.json` and `server/package.json` for the complete and current script definitions.

---

# Future Improvements

Potential future enhancements include:

- Email verification for student accounts.
- Push or in-app notifications for examination updates.
- Automated examination timetable generation.
- QR-code-based examination verification.
- CSV or spreadsheet import for students and examinations.
- Audit logs for administrative changes.
- Automated unit and integration tests.
- Docker containerization.
- CI/CD pipeline integration.
- Redis caching for frequently accessed schedules.
- Pagination for large user and examination lists.

---

# Contributions

Contributions, suggestions, and bug reports are welcome.

To contribute:

1. Fork the repository.
2. Create a branch for your changes.
3. Implement your changes and test them.
4. Commit your changes with a descriptive commit message.
5. Open a pull request describing your contribution.

---

# Author

**Kelvin Oppong Agyeman**

Software Engineer | Backend Development

- **GitHub:** [GitHub Profile](https://github.com/kelvin-agyeman)
- **LinkedIn:** [Connect with me](https://www.linkedin.com/in/kelvin-agyeman-83b2142a7)
- **Email:** kelvinagyeman11@gmail.com

---

# License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
