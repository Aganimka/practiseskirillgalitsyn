# Garden Products E-commerce Store

## Overview

This is a full-stack e-commerce application for garden products built with React, Express, and PostgreSQL. The application allows users to browse product categories, view individual products, filter by price and discount status, and manage a shopping cart. It features a modern UI built with shadcn/ui components and Tailwind CSS.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: React Router DOM for client-side navigation
- **State Management**: Redux Toolkit for global state (cart, products)
- **Data Fetching**: TanStack React Query for server state management
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Forms**: React Hook Form for form handling

The frontend follows a page-based structure with reusable components. Pages are located in `client/src/pages/` and shared components in `client/src/components/`. The store is configured in `client/src/store/` with separate slices for cart and products.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Build Tool**: Vite for development and esbuild for production bundling
- **API Pattern**: RESTful JSON API with routes prefixed under `/api`
- **Development**: Hot module replacement via Vite middleware integration

The server serves both the API endpoints and the React frontend. In development, Vite middleware handles HMR; in production, static files are served from the `dist/public` directory.

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (via Neon serverless driver)
- **Schema Location**: `shared/schema.ts` - contains table definitions shared between frontend and backend
- **Migrations**: Managed via `drizzle-kit push` command

Currently, the application uses in-memory storage (`MemStorage` class in `server/storage.ts`) for user data, with the database schema prepared for PostgreSQL integration.

### Key Design Decisions

1. **Monorepo Structure**: Client, server, and shared code coexist in one repository with path aliases (`@/` for client, `@shared/` for shared code)

2. **Type Safety**: Drizzle-zod integration generates Zod schemas from database tables for runtime validation

3. **Component Library**: shadcn/ui provides accessible, customizable components that can be modified directly in the codebase

4. **State Split**: Cart state uses Redux (client-only persistence needed), while product data uses React Query (server-synchronized)

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connected via `DATABASE_URL` environment variable
- **@neondatabase/serverless**: Neon's serverless PostgreSQL driver for edge compatibility

### Third-Party Services
- **Google Fonts**: Montserrat font family loaded via CDN

### Key NPM Packages
- **drizzle-orm** / **drizzle-kit**: Database ORM and migration tooling
- **@tanstack/react-query**: Server state management
- **@reduxjs/toolkit**: Client state management
- **react-hook-form** / **@hookform/resolvers**: Form handling with Zod validation
- **Radix UI primitives**: Accessible component primitives (dialog, dropdown, tabs, etc.)
- **tailwindcss** / **class-variance-authority**: Styling utilities
- **express-session** / **connect-pg-simple**: Session management (available but not fully implemented)