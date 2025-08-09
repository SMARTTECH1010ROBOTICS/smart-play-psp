# Overview

Smart Play PSP is a modern web-based PlayStation Portable (PSP) emulator application built with React and Express. The application provides a comprehensive gaming experience with features like game library management, save state functionality, multiplayer support, cloud synchronization, and graphics enhancement options. The frontend offers an interactive gaming interface with emulator controls, while the backend handles game data, user management, and API services.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Components**: Radix UI primitives with shadcn/ui component system for consistent design
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth animations and transitions
- **Form Handling**: React Hook Form with Zod validation for type-safe forms

## Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database ORM**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Session Management**: Express sessions with PostgreSQL session store
- **Development**: Vite integration for hot module replacement in development mode

## Database Schema Design
The application uses a relational database structure with four main entities:
- **Users**: Authentication and user management
- **Games**: ROM library with metadata (title, genre, cover images)
- **Save States**: Game progress snapshots with state data
- **Game Settings**: User preferences for graphics, performance, and emulation settings

## API Architecture
RESTful API design with the following endpoint categories:
- **Games API**: CRUD operations for game library management
- **Save States API**: Managing game save states and progress
- **Settings API**: User preference and emulation configuration
- **Upload API**: ROM file handling and processing

## Development Environment
- **Build System**: Vite for frontend bundling and esbuild for backend compilation
- **Type Safety**: Comprehensive TypeScript configuration across frontend, backend, and shared types
- **Code Quality**: Structured imports with path aliases for clean module resolution
- **Hot Reload**: Integrated development server with live reloading for both frontend and backend

# External Dependencies

## Database Services
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL for production
- **Drizzle Kit**: Database migration and schema management tools

## UI and Design Libraries
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **Framer Motion**: Animation library for smooth user interactions

## Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation for runtime type checking
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

## Development Tools
- **Vite**: Fast build tool and development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking and enhanced developer experience
- **PostCSS**: CSS processing with Tailwind CSS integration

## Server Infrastructure
- **Express.js**: Web framework for RESTful API development
- **Connect PG Simple**: PostgreSQL session store for user sessions
- **Date-fns**: Modern date utility library for date manipulation
- **CORS and Security**: Standard Express middleware for API security