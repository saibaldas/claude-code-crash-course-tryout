# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

HookHub is a Next.js 15 application using the App Router architecture with TypeScript and TailwindCSS. The project uses Turbopack for development and build optimization.

## Development Commands

- **Development server**: `npm run dev` (starts dev server with Turbopack at http://localhost:3000)
- **Build**: `npm run build` (production build with Turbopack)
- **Production server**: `npm run start` (starts production server)
- **Linting**: `npm run lint` (runs ESLint with Next.js TypeScript config)

## Architecture

### File Structure
- `src/app/` - Next.js App Router pages and layouts
- `src/app/layout.tsx` - Root layout with Geist fonts and global CSS
- `src/app/page.tsx` - Homepage component
- `src/app/globals.css` - Global styles with TailwindCSS imports and CSS variables

### Technology Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS v4 with PostCSS
- **Fonts**: Geist Sans and Geist Mono from Google Fonts
- **Build Tool**: Turbopack for fast development and builds
- **Linting**: ESLint with Next.js TypeScript configuration

### Styling Approach
- Uses TailwindCSS v4 with modern `@import "tailwindcss"` syntax
- CSS custom properties for theming (light/dark mode support)
- Font variables integrated with TailwindCSS theme
- Responsive design with mobile-first approach

### Key Configurations
- ESLint configured with Next.js core web vitals and TypeScript rules
- PostCSS configured for TailwindCSS processing
- Auto-responsive design patterns using TailwindCSS grid and flexbox
- Dark mode support via CSS custom properties and media queries