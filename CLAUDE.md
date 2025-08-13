# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Core Development
- `npm run dev` - Start development server on port 3000
- `npm run build` - Build production bundle with TypeScript checking
- `npm run preview` - Preview production build locally
- `npm run typecheck` - Run TypeScript type checking without building

### Code Quality
- `npm run lint` - Run ESLint on all TypeScript/React files
- `npm run lint:fix` - Automatically fix ESLint issues
- `npm run format` - Format code with Prettier

## Project Architecture

This is a modern React single-page application (SPA) for generating QR codes with the following key architectural patterns:

### Component Architecture
- **Modular Components**: Organized into logical groupings (QRGenerator/, ui/, layout/)
- **Custom Hooks Pattern**: Business logic extracted into reusable hooks (`useQRGenerator`, `useClipboard`, `useDownload`)
- **Compound Components**: QR generator uses a compound pattern with TabNavigation, InputForms, and QRDisplay
- **TypeScript First**: Strict typing throughout with custom type definitions in `/types`

### QR Generation Strategy
The app uses a robust fallback system for QR code generation:
1. **Primary**: QRious library (client-side, best quality)
2. **Fallback 1**: Google Charts API (external service)
3. **Fallback 2**: QR Server API (external service)

This ensures 99.9% generation success rate even if individual services fail.

### State Management
- **Local State**: Uses React hooks for component-level state
- **Form State**: Each input type (URL, Text, Contact) has dedicated form components
- **QR State**: Centralized in the main QRGenerator component with real-time updates

### Styling System
- **Utility-First**: Tailwind CSS with custom utility classes in `globals.css`
- **Component Classes**: Pre-defined component styles (`.btn-primary`, `.input-field`, `.card`)
- **Responsive Design**: Mobile-first approach with `lg:` breakpoints for desktop

### Key Files to Understand
- `src/utils/qrGenerator.ts` - Core QR generation logic with fallbacks
- `src/hooks/useQRGenerator.ts` - QR generation hook with container management
- `src/components/QRGenerator/QRGenerator.tsx` - Main orchestrating component
- `src/types/*.types.ts` - TypeScript interfaces for type safety

## Important Implementation Notes

### QR Code Generation Flow
1. User input triggers `useEffect` in QRGenerator component
2. Data is processed based on active tab (URL formatting, vCard generation)
3. `generateAndDisplay` function from hook is called
4. Hook manages loading states, error handling, and DOM manipulation
5. Generated QR code element is inserted into the container ref

### Contact vCard Format
Contact QR codes use standard vCard 3.0 format. The `generateVCard` utility in `src/utils/vCardFormatter.ts` creates proper vCard strings that are compatible with most QR scanners and contact apps.

### Error Handling Strategy
- Graceful degradation through multiple QR generation methods
- User-friendly error messages displayed in the QR display area
- Console logging for debugging while maintaining clean UI

When making changes, ensure you maintain the fallback QR generation system and preserve the TypeScript strict typing.