# Overview

RestaurantPrep is a restaurant logistics application that helps diners know what to expect before they arrive. Built with React, Express, and PostgreSQL, the app provides essential dining protocol information including:
- Seating style (hostess-seated vs. self-seating)
- Payment method (pay at table vs. pay at register)
- Bathroom location (back, upstairs, downstairs, or side/entrance)

The app features a modern interface using shadcn/ui components with search and filtering capabilities, plus the ability to add new restaurants. Uses in-memory storage for development and PostgreSQL database support for production.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: Wouter for client-side routing
- **Component Structure**: Modular component architecture with reusable UI components

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API endpoints for restaurant CRUD operations
- **Storage Layer**: Abstracted storage interface supporting both in-memory and database implementations
- **Validation**: Zod schemas shared between frontend and backend
- **Development Setup**: Vite middleware integration for hot module replacement

## Data Storage
- **Database**: PostgreSQL with Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing

## Authentication & Authorization
- Currently not implemented but architecture supports future addition through the storage interface

## API Structure
- `GET /api/restaurants` - Retrieve all restaurants
- `GET /api/restaurants/:id` - Get specific restaurant by ID
- `GET /api/restaurants/search/:query` - Search restaurants by name
- `GET /api/restaurants/cuisine/:cuisine` - Filter restaurants by cuisine type
- `POST /api/restaurants` - Create new restaurant (implemented in modal component)

The application uses a clean separation of concerns with shared TypeScript types and Zod schemas between client and server, ensuring type safety across the full stack.

# External Dependencies

## Core Framework Dependencies
- **React 18** - Frontend framework with TypeScript support
- **Express.js** - Backend web framework
- **Vite** - Build tool and development server

## Database & ORM
- **@neondatabase/serverless** - Neon PostgreSQL serverless database driver
- **drizzle-orm** - Type-safe SQL ORM
- **drizzle-kit** - Database migration and schema management tool

## UI & Styling
- **@radix-ui/** components - Unstyled, accessible UI primitives
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Utility for creating type-safe component variants
- **lucide-react** - Icon library

## State Management & Data Fetching
- **@tanstack/react-query** - Server state management and caching
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Form validation resolvers

## Validation & Type Safety
- **zod** - Schema validation library
- **drizzle-zod** - Integration between Drizzle and Zod
- **typescript** - Static type checking

## Development Tools
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay
- **@replit/vite-plugin-cartographer** - Replit-specific development tooling
- **wouter** - Lightweight client-side routing

## Utility Libraries
- **clsx** - Conditional className utility
- **date-fns** - Date manipulation library
- **nanoid** - Unique ID generation