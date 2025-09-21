Invoice Management Dashboard - Frontend
This is the client-side application for the Full Stack Node React TypeScript Code Test. It's a modern, responsive web application built with Vite, React, and TypeScript, designed to provide a clean and efficient user interface for managing invoices.
✨ Features
JWT Authentication: Secure login flow with local storage persistence for the access token.
Role-Based Routing:
Protected Routes: Core application routes (like /invoices) are only accessible to authenticated users.
Guest Routes: Authentication routes (like /login) are only accessible to unauthenticated users.
Invoice Dashboard: A clean, sortable table displaying a list of all invoices fetched from the backend.
Interactive UI:
Clickable rows to view detailed invoice information.
An eye-catching modal dialog for displaying invoice details.
Loading skeletons and error states for a smooth user experience.
Client-Side Validation: Robust login form validation using Zod and React Hook Form.
404 Not Found Page: A user-friendly page for any non-existent routes.
Modern & Responsive Design: Styled with Tailwind CSS and Shadcn UI for a professional look and feel on all devices.
🛠️ Tech Stack & Libraries
Framework: React with Vite
Language: TypeScript
Styling: Tailwind CSS
UI Components: Shadcn UI & Lucide React (Icons)
Routing: React Router DOM
Server State Management: TanStack Query (React Query)
HTTP Client: Axios
Form Management & Validation: React Hook Form & Zod
Package Manager: pnpm
🚀 Getting Started
Follow these instructions to get the project up and running on your local machine.
Prerequisites
Node.js (version 18.x or later recommended)
pnpm package manager (npm install -g pnpm)
A running instance of the corresponding backend server. This application expects the API to be available at http://localhost:3000.
Installation & Setup
Navigate to the project directory:
code
Bash
cd client
Install all dependencies:
This will install all the necessary libraries defined in package.json.
code
Bash
pnpm install
Environment Variables (Optional):
The API base URL is hardcoded in src/api/axios.ts to http://localhost:3000. If your backend runs on a different port, you can modify it there.
📜 Available Scripts
In the project directory, you can run the following commands:
pnpm dev
Starts the development server with Hot Module Replacement (HMR).
Open http://localhost:5173 (or the port shown in your terminal) to view it in your browser. The page will reload if you make edits.
pnpm build
Builds the app for production to the dist folder. It correctly bundles React in production mode and optimizes the build for the best performance.
pnpm preview
Serves the production-ready build from the dist folder locally. This is a good way to check the final bundle before deploying.
📂 Project Structure
The source code is organized within the src directory as follows:
code
Code
/src
├── api/
│   └── axios.ts         # Axios instance and request interceptor for auth tokens
├── components/
│   ├── ui/              # Shadcn UI components
│   ├── GuestRoute.tsx   # (If used) Logic for guest-only routes
│   ├── InvoiceList.tsx  # The main table component
│   ├── ...              # Other reusable components
│   └── ProtectedRoute.tsx # Middleware-like component for protected routes
├── pages/
│   ├── InvoicesPage.tsx # The main dashboard page
│   ├── LoginPage.tsx    # The user login page
│   └── NotFoundPage.tsx # The 404 error page
├── types/
│   └── index.ts         # TypeScript type definitions (e.g., Invoice type)
├── App.tsx              # Main application component with router setup
├── main.tsx             # The application entry point
└── index.css            # Global styles and Tailwind directives