# TaskFlow - Personal Productivity Platform

## Overview

TaskFlow is a personal productivity application designed to help users organize projects and tasks efficiently. The application focuses on clean information architecture, minimal friction for task entry, and scannable data displays. Built with a modern React frontend and Express backend, it emphasizes efficiency and clarity in productivity workflows.

The platform enables users to:
- Create and manage multiple projects
- Track tasks within projects with status, priority, and due dates
- Filter and search tasks across different dimensions
- View project statistics and completion progress
- Work with a responsive, mobile-friendly interface

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript using Vite as the build tool

**Routing**: The application uses `wouter` for client-side routing with three main routes:
- `/login` - Authentication page
- `/` - Dashboard with project overview
- `/projects/:id` - Individual project detail pages

**State Management**: 
- React Query (@tanstack/react-query) handles all server state with query invalidation
- Context API for authentication state (AuthContext)
- Local React state for UI interactions

**UI Component Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling. The design system follows Material Design principles with productivity app refinements, using an 8px grid spacing system.

**Styling Approach**:
- Tailwind CSS with custom theme configuration
- CSS variables for theming (light/dark mode support)
- Design tokens for colors, spacing, and shadows defined in `index.css`
- Component-level styling using Tailwind utility classes

**Offline Capabilities**: Local storage caching for tasks with sync functionality to enable offline task viewing and basic CRUD operations.

### Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js

**Development vs Production**:
- Development mode uses Vite middleware for hot module replacement
- Production mode serves pre-built static assets from the `dist/public` directory
- Separate entry points (`index-dev.ts` and `index-prod.ts`) handle environment-specific setup

**API Design**: RESTful API with JSON request/response format
- Authentication endpoints (`/api/auth/signup`, `/api/auth/login`)
- Project CRUD operations (`/api/projects/*`)
- Task CRUD operations (`/api/tasks/*`)
- Statistics endpoint for project summaries (`/api/projects/stats`)

**Data Storage Pattern**: Abstract storage interface (`IStorage`) with in-memory implementation (`MemStorage`) for development. The interface defines methods for users, projects, and tasks, allowing easy swapping to database-backed storage.

**Schema Validation**: Zod schemas generated from Drizzle ORM table definitions using `drizzle-zod` for runtime request validation.

### Data Storage Solutions

**ORM**: Drizzle ORM configured for PostgreSQL dialect

**Schema Design**:
- `users` table: User authentication and profile data
- `projects` table: Project metadata including name, description, color coding, and user ownership
- `tasks` table: Task details including title, description, status, priority, due dates, and completion tracking

**Database Configuration**: 
- Connection managed through `DATABASE_URL` environment variable
- Schema migrations stored in `/migrations` directory
- Currently using in-memory storage implementation with infrastructure ready for PostgreSQL migration

**Relationship Model**:
- Projects belong to users (one-to-many)
- Tasks belong to both projects and users (many-to-one relationships)
- No foreign key constraints defined in current schema (UUIDs used for references)

### Authentication and Authorization

**Authentication Strategy**: 
- Simple username/password authentication without session management
- User credentials stored in plain text (development/prototype approach)
- Client-side authentication state persisted in localStorage
- No server-side session tracking or JWT implementation

**Authorization Pattern**:
- User ID passed as query parameter for data scoping
- No middleware-based route protection
- Client-side route protection via `ProtectedRoute` component
- Trust-based model (suitable for single-user or prototype scenarios)

**Security Considerations**: Current implementation is suitable for development/prototyping. Production deployment would require:
- Password hashing (bcrypt/argon2)
- Session management or JWT tokens
- Server-side authorization middleware
- HTTPS enforcement
- CSRF protection

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives for accessible, unstyled component foundations
- Lucide React for iconography
- date-fns for date formatting and manipulation
- cmdk for command palette functionality
- embla-carousel-react for carousel components

**Build & Development Tools**:
- Vite for fast development and optimized production builds
- TypeScript for type safety across the stack
- ESBuild for server-side bundling in production
- Tailwind CSS with PostCSS for styling

**Database & ORM**:
- Drizzle ORM for type-safe database interactions
- @neondatabase/serverless for PostgreSQL connectivity (prepared for Neon DB)
- drizzle-kit for schema migrations

**State & Data Fetching**:
- TanStack React Query for server state management
- React Hook Form with Zod resolver for form handling and validation

**Replit-Specific**:
- @replit/vite-plugin-runtime-error-modal for development error overlays
- @replit/vite-plugin-cartographer for code navigation
- @replit/vite-plugin-dev-banner for development environment indicators