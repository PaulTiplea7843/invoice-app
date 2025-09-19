# Full Stack Invoice App - Backend (NestJS)

This is the backend server for the code assessment, built with NestJS, Prisma, and PostgreSQL.

## Prerequisites

-   Node.js (v18+)
-   pnpm
-   Docker and Docker Compose

## Setup and Installation

1.  **Clone the repository.**

2.  **Navigate to the server directory:**
    ```bash
    cd server
    ```

3.  **Install dependencies:**
    ```bash
    pnpm install
    ```

4.  **Create a `.env` file** in the `/server` root directory. Copy the contents from the example below. The default `DATABASE_URL` is configured to work with the provided Docker setup.

    ```env
    # .env
    DATABASE_URL="postgresql://user:password@localhost:5432/invoices?schema=public"
    JWT_SECRET="YOUR_SUPER_SECRET_KEY_THAT_IS_LONG_AND_RANDOM"
    ```

## Running the Application

1.  **Start the PostgreSQL database container:**
    ```bash
    docker-compose up -d
    ```

2.  **Run database migrations:** This command will create the `User` and `Invoice` tables based on the `schema.prisma` file.
    ```bash
    pnpm prisma migrate dev
    ```

3.  **Seed the database:** This script will populate the database with a demo user and several invoices.
    ```bash
    pnpm prisma db seed
    ```

4.  **Start the development server:**
    ```bash
    pnpm run start:dev
    ```
    The server will be running on `http://localhost:3001`.

## API Endpoints

-   `POST /api/auth/login`: Authenticates a user and returns a JWT.
-   `GET /api/invoices`: (Protected) Returns a list of invoices for the authenticated user.
-   `GET /api/invoices/:id`: (Protected) Returns a single invoice by its ID.

## Demo Credentials

-   **Email:** `user@example.com`
-   **Password:** `password123`