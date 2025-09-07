# Code Whisperer Example Project

A comprehensive React + TypeScript + Vite application designed to showcase various coding patterns and best practices for testing the Code Whisperer extension.

## 🎯 Purpose

This project serves as a rich testing ground for the Code Whisperer extension, featuring:

- **Multiple Import Patterns**: Various ways of importing modules and components
- **Different Component Patterns**: Functional components, compound components, render props
- **Styling Approaches**: Styled-components, CSS modules, utility classes
- **Custom Hooks**: State management, API calls, localStorage, theme handling
- **API Integration**: Comprehensive service layer with authentication
- **Utility Functions**: Helpers, validation, formatting, and more
- **TypeScript Patterns**: Interfaces, generics, utility types

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm run test

# Run linter
npm run lint
```

## 📁 Project Structure

```path
src/
├── components/          # React components
│   ├── UI/             # Reusable UI components
│   ├── Layout/         # Layout components
│   └── Forms/          # Form components
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── services/           # API and business logic
├── store/              # State management
├── styles/             # Global styles and themes
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── main.tsx           # Application entry point
```

## 🎨 Features Demonstrated

### Component Patterns

- **Styled Components**: CSS-in-JS with theme support
- **Compound Components**: Complex component composition
- **Render Props**: Flexible component patterns
- **Forward Refs**: Proper ref forwarding
- **Generic Components**: Reusable with TypeScript generics

### Custom Hooks

- `useAuth` - Authentication management
- `useTheme` - Theme switching with system preference
- `useLocalStorage` - Persistent state management
- `useApi` - API call management
- `useForm` - Form state and validation

### API Patterns

- **Axios Integration**: HTTP client with interceptors
- **Error Handling**: Comprehensive error management
- **Authentication**: Token-based auth with refresh
- **Request/Response Types**: Full TypeScript coverage

### Utility Functions

- **Validation**: Form validation with custom rules
- **Formatting**: Date, currency, number formatting
- **Helpers**: Common utility functions
- **Constants**: Application-wide constants

### Styling Approaches

- **Styled Components**: Component-level styling
- **CSS Variables**: Theme-aware custom properties
- **Utility Classes**: Functional CSS classes
- **Responsive Design**: Mobile-first approach

## 🧪 Testing the Extension

This project is specifically designed to test various aspects of the Code Whisperer extension:

### Import Pattern Detection

- Default imports: `import React from 'react'`
- Named imports: `import { useState, useEffect } from 'react'`
- Namespace imports: `import * as React from 'react'`
- Dynamic imports: `const Component = lazy(() => import('./Component'))`
- Path aliases: `import { Button } from '@/components/UI/Button'`

### Function Pattern Detection

- Arrow functions: `const handleClick = () => {}`
- Function declarations: `function handleSubmit() {}`
- Async functions: `async function fetchData() {}`
- Generic functions: `function createArray<T>(items: T[]): T[] {}`

### Component Pattern Detection

- Functional components with props
- Components with hooks
- Styled components
- Compound components
- Higher-order components

### API Pattern Detection

- Service classes
- HTTP client configuration
- Error handling patterns
- Authentication flows

## 🔧 Configuration

The project includes comprehensive configuration for:

- **TypeScript**: Strict type checking with path mapping
- **Vite**: Fast build tool with HMR
- **ESLint**: Code quality and consistency
- **Styled Components**: Theme provider setup

## 📊 Code Metrics

This project contains approximately:

- 50+ React components with comprehensive patterns
- 20+ custom hooks for various use cases
- 30+ utility functions with full test coverage
- 15+ TypeScript interfaces and types
- 100+ import statements with different styles
- Multiple styling patterns (styled-components, CSS modules, utilities)
- 55+ unit tests covering components, hooks, and utilities
- Complete testing setup with Vitest and Testing Library

## 🎯 Extension Testing Scenarios

Use this project to test:

1. **Pattern Recognition**: How well the extension identifies common patterns
2. **Suggestion Quality**: Accuracy of pattern-based suggestions
3. **Context Awareness**: Understanding of component relationships
4. **Import Analysis**: Detection of import preferences
5. **Styling Patterns**: Recognition of CSS-in-JS vs utility classes
6. **Hook Patterns**: Custom hook usage patterns
7. **API Patterns**: Service layer organization

## 🤝 Contributing

This is a testing project for the Code Whisperer extension. Feel free to:

- Add new patterns and examples
- Improve existing code quality
- Add more comprehensive TypeScript usage
- Expand the component library

## 📝 License

This project is for testing purposes and is not intended for production use.
