# Full Stack Invoice App - Frontend (React + Vite)

This is the frontend client for the code assessment, built with React, Vite, TypeScript, and Tailwind CSS.

## Prerequisites

-   Node.js (v18+)
-   pnpm

## Setup and Installation

1.  **Clone the repository.**

2.  **Navigate to the client directory:**
    ```bash
    cd client
    ```

3.  **Install dependencies:**
    ```bash
    pnpm install
    ```

4.  **API Configuration:** This project is pre-configured to connect to a backend server running on `http://localhost:3001`. If your backend is on a different address, you can change the `baseURL` in `/client/src/api/axios.ts`.

## Running the Application

1.  **Ensure the backend server is running.** The frontend application needs to connect to the API to function correctly.

2.  **Start the development server:**
    ```bash
    pnpm run dev
    ```
    The application will be available at `http://localhost:5173` (or the port specified in your terminal).

## Key Features & Pages

-   `/login`: A secure login page for user authentication. Authenticated users are redirected away from this page.
-   `/invoices`: (Protected) A dashboard that displays a list of all invoices for the logged-in user.
-   `*` (Catch-all): A user-friendly "404 Not Found" page for any invalid URLs.

## Demo Credentials

Use these credentials to log into the application:

-   **Email:** `user@example.com`
-   **Password:** `password123`