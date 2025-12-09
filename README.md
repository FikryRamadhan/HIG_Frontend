# Frontend Application for E-commerce/Inventory Management

This project is a modern frontend application built for an E-commerce or Inventory Management system. It provides a user-friendly interface for various functionalities, including authentication, dashboard access, product management, purchase orders, and stock management.

## Technologies Used

*   **Frontend Framework**: React 19
*   **Language**: TypeScript
*   **Build Tool/Dev Server**: Vite
*   **Styling**: Tailwind CSS (with Radix UI for accessible components)
*   **State Management**: Zustand
*   **Routing**: React Router DOM
*   **HTTP Client**: Axios
*   **UI Components**: Radix UI, Lucide React (icons)
*   **Notifications**: React Hot Toast
*   **Linting**: ESLint

## Key Features

*   **User Authentication**: Secure login and session management using JWT.
*   **Dashboard**: Overview and quick access to key information.
*   **Product Management**: View, add, edit, and manage products, including image uploads, pagination, and search.
*   **Purchase Orders**: Create and manage purchase orders.
*   **Stock Management**: Update and track inventory levels.
*   **Responsive Design**: Built with Tailwind CSS for a mobile-first and responsive user experience.

## Project Structure

The project follows a feature-sliced architecture, organizing code by domain and responsibility.

```
.
├── public/                 # Static assets
├── src/
│   ├── app/                # Application-wide concerns (global state, services, router)
│   │   ├── components/     # Common application components
│   │   ├── constants/      # Application constants
│   │   ├── hooks/          # Global custom hooks
│   │   ├── router/         # Routing configuration and protected routes
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── PublicOnlyRoute.tsx
│   │   ├── services/       # API services configuration (e.g., axios instance)
│   │   │   └── api.ts
│   │   ├── store/          # Global state management (Zustand stores)
│   │   │   └── auth.ts
│   │   └── types/          # Global TypeScript types
│   ├── components/         # Reusable UI components (shadcn/ui or similar)
│   │   └── ui/             # Standard UI components (buttons, inputs, cards, etc.)
│   ├── features/           # Feature-specific modules (auth, products, dashboard, etc.)
│   │   ├── auth/           # Authentication related modules
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── pages/
│   │   │   └── types/
│   │   ├── dashboard/      # Dashboard related modules
│   │   ├── landing/        # Landing page related modules
│   │   ├── products/       # Product management modules
│   │   ├── purchase-orders/ # Purchase order modules
│   │   └── stock-management/ # Stock management modules
│   ├── lib/                # Utility functions and helpers
│   │   └── utils.ts
│   ├── styles/             # Global styles
│   │   └── globals.css
│   ├── App.tsx             # Main application component
│   └── main.tsx            # Entry point for the React application
└── ...                     # Other configuration files (package.json, tsconfig.json, etc.)
```

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Cloning the Repository

First, clone the repository to your local machine:

```bash
git clone <repository-url>
cd frontend # Or navigate to the frontend directory if part of a monorepo
```

Replace `<repository-url>` with the actual URL of your Git repository.

### Installation

Install the necessary npm packages:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Running the Development Server

To start the development server with hot module reloading:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will typically run on `http://localhost:5173`.

### Building for Production

To build the application for production, which generates optimized static assets in the `dist` directory:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

You can then preview the production build locally:

```bash
npm run preview
# or
yarn preview
# or
pnpm preview
```

## API Endpoints

This frontend application interacts with a backend API. A comprehensive list of all API endpoints, their methods, request/response formats, and authentication requirements can be found in the `endpoints.md` file located in the project root.

The base URL for the API is configured in `src/app/services/api.ts`.

Example API base URL: `http://localhost:3500/api`

## Authentication Flow

The application utilizes JSON Web Tokens (JWT) for user authentication.

1.  **Login**: Users provide their credentials via the `LoginPage` (`src/features/auth/pages/LoginPage.tsx`).
2.  **Token Storage**: Upon successful login, the received JWT token and user details are stored in the global authentication store (`src/app/store/auth.ts`) managed by Zustand.
3.  **Authorized Requests**: An Axios interceptor configured in `src/app/services/api.ts` automatically attaches the stored JWT as a `Bearer` token in the `Authorization` header for all subsequent API requests.
4.  **Route Protection**: The `ProtectedRoute.tsx` (`src/app/router/ProtectedRoute.tsx`) component ensures that only authenticated users can access specific routes within the application. The backend also enforces role-based access control (e.g., `owner`, `staff`).

## Environment Variables

Currently, the API base URL is hardcoded within `src/app/services/api.ts`. For better flexibility and maintainability in different environments (development, staging, production), it is recommended to manage this via environment variables.

For Vite projects, you can use `.env` files (e.g., `.env.development`, `.env.production`) and access variables via `import.meta.env`.

Example of how to externalize the API base URL:

1.  Create a `.env` file in the project root:
    ```
    VITE_API_BASE_URL=http://localhost:3500/api
    ```
2.  Modify `src/app/services/api.ts` to use this environment variable:
    ```typescript
    // Before:
    // const API_BASE_URL = 'http://localhost:3500/api';
    // After:
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3500/api'; // Fallback for safety

    export const api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    ```

This change will provide more flexibility when deploying the application to different environments.