# QR Generator - Arabic QR Code and Short Link Service

## Overview

QR Generator is a comprehensive web service that provides QR code generation and URL shortening capabilities with Arabic language support and RTL layout. The application features a freemium model with PayPal payment integration for premium upgrades, click tracking analytics, and customizable short links with custom domains and expiry dates.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (August 11, 2025)

✓ **Email Integration**: Implemented SendGrid email functionality for contact and support forms
✓ **Help Center**: Created interactive FAQ system with search and categorization
✓ **Legal Pages**: Added comprehensive privacy policy and terms of service pages  
✓ **Subscription System**: Built PayPal subscription integration with three tiers ($2, $5, $10)
✓ **Navigation**: Updated all navigation links to work with new pages
✓ **Trust Proxy**: Fixed rate limiting configuration for Replit environment
✓ **UI/UX**: Maintained Arabic RTL layout across all new pages with consistent styling

## System Architecture

### Frontend Architecture

The client-side application is built using modern React with TypeScript, providing a responsive and interactive user interface:

- **React + TypeScript**: Component-based architecture with type safety
- **Tailwind CSS**: Utility-first CSS framework for responsive design with RTL support
- **shadcn/ui**: Pre-built component library based on Radix UI primitives
- **TanStack Query**: Server state management and caching for API requests
- **Wouter**: Lightweight client-side routing solution

The frontend follows a component-driven architecture with:
- Reusable UI components in `/components/ui/`
- Feature-specific components for QR generation, results display, and payment handling
- Custom hooks for mobile detection and toast notifications
- Arabic language support with RTL text direction

### Backend Architecture

The server-side is built on Node.js with Express, providing RESTful APIs and serving static content:

- **Express.js**: Web application framework handling HTTP requests and middleware
- **Rate Limiting**: Express-rate-limit middleware for quota enforcement (100 requests/day free tier)
- **Session Management**: Express-session for user state persistence
- **QR Code Generation**: QRCode library for generating PNG images
- **In-Memory Storage**: Custom storage abstraction with Map-based implementation

The backend implements:
- RESTful API endpoints for QR code creation, retrieval, and analytics
- Rate limiting based on IP addresses for free tier restrictions
- Short URL redirection with click tracking
- PayPal payment integration for premium upgrades

### Data Storage Solutions

The application uses a flexible storage abstraction that supports both in-memory and PostgreSQL implementations:

- **Storage Interface**: Abstract storage layer for data operations
- **In-Memory Storage**: Map-based storage for development and simple deployments
- **PostgreSQL Schema**: Drizzle ORM with schema definitions for production scaling
- **Data Models**: QR codes, usage quotas, payment records, and user management

Key data entities:
- QR codes with original text, short URLs, click counts, and metadata
- Usage quotas tracking daily limits and premium status by IP address
- Payment records linking PayPal transactions to credit grants
- User accounts for future authentication features

### Authentication and Authorization

Currently implements IP-based tracking and session management:

- **IP-based Quotas**: Rate limiting and usage tracking per client IP address
- **Session Storage**: Server-side session management for state persistence
- **Payment Verification**: Server-side PayPal order verification before granting credits

The architecture supports future expansion to user account-based authentication while maintaining backward compatibility with anonymous usage.

### Payment Processing Architecture

PayPal integration follows a secure server-side pattern:

- **PayPal Orders API**: Server-side order creation and capture using official SDK
- **Environment Separation**: Sandbox for development, production for live payments
- **Secure Credentials**: PayPal client credentials stored as environment variables
- **Payment Verification**: All payment processing handled server-side to prevent tampering

The payment flow ensures security by never exposing sensitive PayPal credentials to the client and performing all transaction verification on the server.

## External Dependencies

### Payment Processing
- **PayPal Orders API**: Official PayPal Server SDK for payment processing
- **PayPal Client Credentials**: Requires `PAYPAL_CLIENT_ID` and `PAYPAL_CLIENT_SECRET`
- **Environment Configuration**: Supports both sandbox and production environments

### Database Integration
- **Drizzle ORM**: Type-safe database operations with PostgreSQL support
- **Neon Database**: PostgreSQL-compatible database service integration
- **Connection Pooling**: Uses `@neondatabase/serverless` for serverless database connections

### Development Tools
- **Vite**: Build tool and development server with React plugin
- **TypeScript**: Type checking and compilation
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins and runtime error handling

### UI Component Libraries
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing

### Rate Limiting and Security
- **Express Rate Limit**: Request throttling middleware
- **Express Session**: Session management with configurable storage
- **Crypto**: Node.js built-in module for generating secure random codes

The application is designed to be deployment-ready on Replit with minimal configuration, requiring only PayPal credentials and optional database URL for production scaling.