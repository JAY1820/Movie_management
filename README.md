# Movie Management API (Backend)

This repository contains the backend service for a Movie (or TV Show) Management System. The API supports full CRUD operations, fetches data from an external source (TVMaze), includes unit and integration tests, and is fully containerized with Docker.

---

## Tech Stack

* **Framework:** Node.js with Express.js
* **Database:** MongoDB (using Mongoose ODM)
* **API Documentation:** OpenAPI 3.0 (Swagger)
* **Testing:** Jest & Supertest
* **Containerization:** Docker

---

## Features

* **CRUD Operations:** Full Create, Read, Update, and Delete for TV shows.
* **External API Integration:** Search for shows using the free TVMaze API.
* **Pagination:** The `GET /shows` endpoint is paginated for efficient data retrieval.
* **Validation & Error Handling:** Proper input validation and standardized error responses.
* **Clean Architecture:** Code is structured into Controller, Service, and DAO/Repository layers.
* **Containerized:** Includes a multi-stage Dockerfile for building lean, secure production images.

---

## How to Run the Project

### Prerequisites

* Node.js (v20 or higher)
* npm
* Docker Desktop

---

### 1. Setup

Navigate to the `backend` directory and create a `.env` file by copying the template:

```bash
cd backend
cp example.env .env
```

Edit the `.env` file to configure your MongoDB connection and other environment variables:

```
PORT=3001
MONGO_URI=Your MongoDB connection string (or copy from environment file)
TVMAZE_BASE_URL=https://api.tvmaze.com
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Run the Project

* **Development (hot-reload with nodemon):**

```bash
npm run dev
```
The server will run on `http://localhost:3001`.
---

### 4. API Documentation (Swagger)

Once the server is running, access the Swagger UI at:

```
http://localhost:3001/api-docs
```

This allows you to explore endpoints, parameters, and response formats interactively.

---

### 5. Running Tests

Unit and integration tests are written with Jest & Supertest.

* Run all tests:

```bash
npm test
```

* Run tests in watch mode:

```bash
npm run test:watch
```

Test coverage reports will be generated automatically.

---

### 6. Docker

Build and run the containerized backend:

```bash
docker build -t movie-management-backend .
docker run -p 3001:3001 --env-file .env movie-management-backend
```

