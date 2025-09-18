# Overview

This is an Aluminium Window Calculator application built with React, TypeScript, Express.js, and Framer Motion. The application provides an interactive tool for calculating precise aluminum window dimensions based on door count, aluminum type, lock type, and window dimensions. It features real-time visual feedback through animated diagrams and supports calculations for 2-door, 3-door, and 4-door window configurations with specific mathematical formulas for each type.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using **React 18** with **TypeScript** and follows a component-based architecture. The application uses **Vite** as the build tool and development server for fast development and optimized production builds.

**UI Framework**: The application leverages **shadcn/ui** components built on top of **Radix UI** primitives, providing accessible and customizable UI components. The styling is handled by **Tailwind CSS** with a dark theme configuration featuring green and gray color schemes.

**Animation System**: **Framer Motion** is integrated for smooth animations and transitions, particularly for the window diagram visualizations that respond to calculation changes.

**State Management**: Uses React's built-in state management with hooks for local component state. **TanStack Query** is configured for server state management and data fetching, though the current implementation primarily handles client-side calculations.

**Routing**: Implements **Wouter** as a lightweight routing solution for client-side navigation.

## Backend Architecture
The backend follows an **Express.js** architecture with TypeScript support. The server is configured to handle both API routes and serve the static frontend in production.

**API Structure**: The server is set up with a modular route registration system, though current implementation focuses on the frontend calculator functionality. All API routes are prefixed with `/api`.

**Development Setup**: The server integrates with Vite's development server for hot module replacement and includes custom logging middleware for request monitoring.

## Data Storage Solutions
**Database Integration**: The application is configured to use **PostgreSQL** through **Drizzle ORM** with **Neon Database** as the serverless PostgreSQL provider. The database schema includes user management capabilities.

**In-Memory Storage**: A fallback memory storage implementation is provided for development and testing purposes, implementing the same interface as the database storage.

**Schema Management**: Database schemas are defined using Drizzle with TypeScript, providing type-safe database operations and automatic migration generation.

## Authentication and Authorization
The application includes a basic user authentication schema with username/password fields, though the current implementation focuses on the calculator functionality. The authentication system is designed to be extensible for future user management features.

## Calculation Engine
**Window Calculations**: The core business logic implements specific mathematical formulas for different window configurations:
- 2-door windows: Adjustable height and width with aluminum and lock type modifiers
- 3-door windows: Fixed width (172.3) with panel size variations
- 4-door windows: Fixed width (172.3) with equal panel distribution

**Validation**: Input validation ensures proper numeric values and prevents invalid calculations, with user-friendly error messages.

# External Dependencies

## UI and Styling Libraries
- **@radix-ui/react-***: Comprehensive collection of accessible UI primitives for building the component library
- **tailwindcss**: Utility-first CSS framework for styling with custom design system variables
- **class-variance-authority**: Type-safe variant management for component styling
- **framer-motion**: Animation library for smooth transitions and interactive elements

## Development and Build Tools
- **vite**: Fast build tool and development server with React plugin support
- **typescript**: Type safety and developer experience enhancements
- **esbuild**: Fast JavaScript bundler for production builds

## Database and ORM
- **drizzle-orm**: Type-safe ORM for PostgreSQL database operations
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon Database
- **drizzle-kit**: CLI tools for database migrations and schema management

## State Management and Data Fetching
- **@tanstack/react-query**: Server state management and caching solution
- **wouter**: Lightweight client-side routing library

## Form Handling and Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for form schemas
- **zod**: TypeScript-first schema validation library

## Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **clsx**: Utility for constructing className strings conditionally
- **cmdk**: Command menu component for search and navigation

## Development Environment
- **@replit/vite-plugin-***: Replit-specific development tools for enhanced development experience
- **tsx**: TypeScript execution environment for Node.js development