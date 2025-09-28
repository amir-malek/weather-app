# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A modern React TypeScript weather dashboard with bilingual support (English/Persian), Material UI design system, and comprehensive RTL implementation. The app provides real-time weather data via WeatherAPI.com integration.

## Development Commands

```bash
# Development
npm run dev          # Start development server on http://localhost:5173
npm run build        # Build for production (TypeScript compilation + Vite build)
npm run preview      # Preview production build
npm run lint         # Run ESLint with TypeScript extensions

# Setup
npm install          # Install dependencies
cp .env.example .env # Copy environment template
```

## Environment Configuration

Required environment variables:
- `VITE_WEATHERAPI_KEY`: WeatherAPI.com API key (current: `c6ba1586b28847be975102913252809`)
- `VITE_WEATHERAPI_BASE_URL`: API base URL (`https://api.weatherapi.com/v1`)

## Architecture Overview

### Core Technology Stack
- **Frontend**: React 18 + TypeScript + Vite
- **UI Framework**: Material UI v5 with Emotion for styling
- **State Management**: React Context (no external state library)
- **Routing**: React Router DOM v6 with protected routes
- **HTTP Client**: Axios with custom interceptors
- **Internationalization**: react-i18next with automatic language detection
- **API**: WeatherAPI.com (migrated from OpenWeatherMap)

### Key Architectural Patterns

#### Context-Based State Management
Two primary contexts manage global state:
- **AuthContext** (`/src/contexts/AuthContext.tsx`): User authentication with localStorage persistence
- **ThemeContext** (`/src/contexts/ThemeContext.tsx`): Theme switching, RTL support, and Emotion cache management

#### RTL/Internationalization Architecture
- **Emotion Cache Provider**: Conditional RTL/LTR cache with `@mui/stylis-plugin-rtl`
- **Dynamic Typography**: Persian font (Vazirmatn) automatically applied for `fa` language
- **CSS Logical Properties**: `insetInlineStart`, `marginInlineEnd` for direction-agnostic styling
- **Document Attributes**: Dynamic `dir` and `lang` attribute management

#### API Layer Design
- **Service Layer** (`/src/services/weatherApi.ts`): Axios instance with interceptors
- **Data Transformation** (`/src/utils/weatherMapper.ts`): WeatherAPI responses mapped to internal types
- **Type Safety** (`/src/types/index.ts`): Separate interfaces for WeatherAPI responses and internal data models

### Component Architecture

#### Route Structure
```
/ (redirect to /dashboard)
/login (public)
/dashboard (protected)
```

#### Component Hierarchy
- **App.tsx**: Router setup with context providers
- **ProtectedRoute.tsx**: Authentication wrapper for private routes
- **LoginPage.tsx**: Simple name-based authentication
- **DashboardPage.tsx**: Main weather interface with search and display

#### UI Components
- **Header.tsx**: Navigation with theme/language toggles
- **SearchBar.tsx**: City search with geolocation support
- **WeatherCard.tsx**: Weather data display with responsive design
- **LoadingSpinner.tsx**: Animated loading states
- **ErrorMessage.tsx**: Error handling with retry functionality

### Data Flow

#### Weather Data Pipeline
1. User search/geolocation → WeatherAPI.com request
2. Raw API response → Data mapper transformation
3. Transformed data → React component rendering
4. Error handling at each layer with user-friendly messages

#### Theme/Language Switching
1. User toggle → Context state update
2. Theme change → New Emotion cache + DOM attributes
3. Language change → i18next + document.documentElement updates
4. Automatic font switching (Roboto ↔ Vazirmatn)

## Code Organization Principles

### File Structure Logic
- **Components**: Reusable UI components with TypeScript interfaces
- **Pages**: Route-level components managing data fetching
- **Contexts**: Global state management with provider patterns
- **Services**: External API integration with error handling
- **Utils**: Pure functions for data transformation
- **Types**: TypeScript definitions separated by domain
- **Locales**: Translation files (en.json, fa.json)
- **Theme**: Material UI theme configuration with RTL support

### TypeScript Implementation
- Strict type checking enabled
- Interface-based component props
- Separate types for API responses vs internal data models
- Custom context type definitions with proper error boundaries

### Material UI Integration
- Theme customization with light/dark modes
- RTL support via Emotion cache and Stylis plugins
- Responsive design using MUI Grid and breakpoints
- Custom color palette with tertiary colors

## Development Patterns

### API Integration Pattern
WeatherAPI.com integration uses a service layer pattern:
- Axios interceptors handle authentication and error transformation
- Response mappers ensure backward compatibility after API migration
- Utility functions provide data formatting and icon URL generation

### Error Handling Strategy
- API errors mapped to user-friendly messages
- Component-level error boundaries with retry functionality
- Loading states with smooth transitions
- Graceful fallbacks for missing data

### RTL Implementation
The app implements comprehensive RTL support:
- Emotion cache switching based on language
- CSS logical properties instead of directional properties
- Persian font integration via Google Fonts
- Document attribute management for proper text direction

## WeatherAPI.com Integration

### Migration Notes
Recently migrated from OpenWeatherMap to WeatherAPI.com:
- **Benefits**: 1M calls/month vs 1K/day, better search, more data
- **Backward Compatibility**: Data mappers maintain existing component interfaces
- **New Features**: Enhanced search/autocomplete via dedicated endpoint

### API Endpoints Used
- `/current.json`: Current weather data
- `/forecast.json`: Weather forecasts (includes sunrise/sunset)
- `/search.json`: City search and autocomplete

### Data Mapping Strategy
Raw WeatherAPI responses are transformed to maintain compatibility:
- Weather condition codes mapped to internal enum
- Temperature units standardized to Celsius
- Icon URLs converted from WeatherAPI CDN format
- Sunrise/sunset extracted from forecast data when needed

## Performance Considerations

### Build Optimization
- TypeScript compilation before Vite build
- Bundle size warnings for chunks >500KB
- Production builds include asset optimization
- CSS-in-JS with runtime theme switching

### Runtime Performance
- Context providers minimize re-renders
- Weather data caching through axios interceptors
- Lazy loading ready for future route additions
- Responsive images and icon optimization

This codebase is production-ready with comprehensive error handling, accessibility features, and international support. The architecture supports easy feature additions while maintaining type safety and performance.