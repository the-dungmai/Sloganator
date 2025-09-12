# Overview

This is an AI-powered marketing slogan generator web application built with React and Express. The app allows users to input business descriptions and generate creative, customizable slogans using OpenAI's API. Users can specify language, tone, number of variants, and whether they want explanations for the generated slogans. The application features a modern, dark-themed UI with a professional gradient design.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with minimal overhead
- **UI Components**: Radix UI primitives with shadcn/ui component library for accessible, customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management, caching, and API interactions
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple

## Data Storage Solutions
- **Primary Database**: PostgreSQL hosted on Neon Database for production scalability
- **ORM**: Drizzle ORM chosen for excellent TypeScript integration and performance
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **In-Memory Fallback**: MemStorage class provides development/testing database simulation
- **Session Store**: PostgreSQL-based session storage for user authentication persistence

## Authentication and Authorization
- **Session-based Authentication**: Express sessions with PostgreSQL storage for secure user management
- **User Management**: Custom user creation and authentication system with username/password
- **Request Validation**: Zod schemas for runtime type validation and API request sanitization

## API Structure
- **RESTful Design**: `/api/slogans/generate` endpoint for slogan generation
- **Request Validation**: Zod schema validation for business description, language, variants, tone, and explanation preferences
- **Response Format**: Structured JSON responses with generated slogans and optional explanations
- **Error Handling**: Centralized error middleware with proper HTTP status codes and error messages

# External Dependencies

## Third-Party Services
- **OpenAI API**: GPT integration for creative slogan generation with customizable prompts and tone control
- **Neon Database**: Serverless PostgreSQL hosting for production database needs

## Key Libraries and Frameworks
- **UI Framework**: React 18 with TypeScript for component-based architecture
- **Component Library**: Radix UI primitives with shadcn/ui for accessible, pre-built components
- **Styling**: Tailwind CSS with PostCSS for utility-first styling approach
- **Database**: Drizzle ORM with PostgreSQL adapter for type-safe database operations
- **API Client**: TanStack Query for data fetching, caching, and synchronization
- **Form Handling**: React Hook Form with Zod resolvers for form validation
- **Date Handling**: date-fns for date manipulation and formatting
- **Icons**: Lucide React for consistent iconography
- **Development Tools**: Vite for build tooling, ESBuild for server bundling

## Development and Build Tools
- **Build System**: Vite with React plugin and runtime error overlay for development
- **TypeScript**: Strict type checking with path mapping for clean imports
- **Code Quality**: ESLint and TypeScript compiler for code quality and consistency
- **Replit Integration**: Custom Vite plugins for Replit development environment support