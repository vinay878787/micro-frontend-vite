# Micro Frontend Architecture - Technical Documentation

## Overview

This document provides an in-depth technical explanation of the micro frontend architecture implemented in this project.

## Architecture Pattern

This project implements the **Runtime Integration** pattern using **Module Federation**, which allows multiple independent builds to form a single application.

### Key Characteristics

1. **Runtime Composition**: Applications are composed at runtime, not build time
2. **Independent Deployments**: Each micro frontend can be deployed separately
3. **Shared Dependencies**: React and ReactDOM are shared at runtime
4. **Dynamic Loading**: Remote modules are loaded on demand
5. **Type Safety**: Full TypeScript support across boundaries

## Technical Stack

### Core Technologies
- **Vite 5.x**: Build tool and dev server
- **React 18.x**: UI library
- **TypeScript 5.x**: Type safety
- **@originjs/vite-plugin-federation**: Module Federation for Vite

### Supporting Libraries
- **react-router-dom**: Client-side routing (host only)
- **concurrently**: Run multiple dev servers

## Module Federation Deep Dive

### What is Module Federation?

Module Federation is a Webpack 5 feature (ported to Vite) that allows a JavaScript application to dynamically load code from another application at runtime.

### How It Works

```
┌──────────────────────────────────────────────────────────┐
│  Browser                                                  │
│                                                           │
│  1. Loads Host Application                               │
│     ↓                                                     │
│  2. Host requests remoteEntry.js from Remote             │
│     ↓                                                     │
│  3. remoteEntry.js provides manifest of exposed modules  │
│     ↓                                                     │
│  4. Host lazy-loads specific modules as needed           │
│     ↓                                                     │
│  5. Shared dependencies (React) are deduplicated         │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

### Configuration Breakdown

#### Shared Library Configuration

```typescript
// apps/shared/vite.config.ts
federation({
  name: 'shared',                    // Unique identifier
  filename: 'remoteEntry.js',        // Entry file name
  exposes: {                         // Modules to expose
    './Button': './src/components/Button',
    './Card': './src/components/Card',
    './Input': './src/components/Input',
    './Header': './src/components/Header'
  },
  shared: ['react', 'react-dom']     // Shared dependencies
})
```

**Explanation:**
- `name`: Unique identifier for this remote
- `filename`: The manifest file that lists all exposed modules
- `exposes`: Map of module names to file paths
- `shared`: Dependencies shared across all apps (prevents duplication)

#### Host Configuration

```typescript
// apps/host/vite.config.ts
federation({
  name: 'host',
  remotes: {                         // Remote modules to consume
    shared: 'http://localhost:3001/assets/remoteEntry.js',
    remote: 'http://localhost:3002/assets/remoteEntry.js'
  },
  shared: ['react', 'react-dom', 'react-router-dom']
})
```

**Explanation:**
- `remotes`: Map of remote names to their remoteEntry.js URLs
- Host doesn't expose anything, only consumes
- Includes react-router-dom in shared deps

#### Remote Configuration

```typescript
// apps/remote/vite.config.ts
federation({
  name: 'remote',
  filename: 'remoteEntry.js',
  exposes: {
    './App': './src/App'             // Expose main App component
  },
  remotes: {
    shared: 'http://localhost:3001/assets/remoteEntry.js'
  },
  shared: ['react', 'react-dom']
})
```

**Explanation:**
- Both exposes (App) and consumes (shared components)
- This allows remote to be standalone or embedded

## Code Splitting and Lazy Loading

### Why Lazy Loading?

Lazy loading is crucial for:
1. Reducing initial bundle size
2. Loading remotes only when needed
3. Better performance
4. Handling loading states

### Implementation

```typescript
import React, { Suspense, lazy } from 'react';

// Lazy load remote component
const Button = lazy(() => import('shared/Button'));

function MyComponent() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Button>Click Me</Button>
    </Suspense>
  );
}
```

### Loading Flow

```
User navigates to page
        ↓
React renders component
        ↓
Encounters lazy(() => import('shared/Button'))
        ↓
Suspense shows fallback
        ↓
Browser fetches remoteEntry.js (if not cached)
        ↓
Browser fetches Button module
        ↓
Suspense hides fallback, shows Button
```

## Dependency Sharing Strategy

### Singleton Pattern

React must be a singleton to work correctly. Module Federation ensures this:

```typescript
shared: ['react', 'react-dom']
```

This configuration tells Module Federation:
1. Only load one copy of React
2. Share that copy across all micro frontends
3. Version must be compatible across all apps

### Version Compatibility

All applications use React 18.2.0. If versions differ, Module Federation will:
1. Check version ranges
2. Use highest compatible version
3. Fall back to loading separate copy if incompatible

## TypeScript Integration

### Type Declarations

Remote modules need type declarations for TypeScript:

```typescript
// vite-env.d.ts
declare module 'shared/Button' {
  import { FC } from 'react';
  export interface ButtonProps {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'small' | 'medium' | 'large';
    children: React.ReactNode;
  }
  const Button: FC<ButtonProps>;
  export default Button;
}
```

This provides:
- Type checking
- IntelliSense/autocomplete
- Compile-time error detection

## Development Workflow

### Starting Applications

```bash
# All at once
npm run dev

# Or individually (recommended for debugging)
npm run dev:shared  # Terminal 1
npm run dev:remote  # Terminal 2
npm run dev:host    # Terminal 3
```

### Port Strategy

- **3001**: Shared components (base dependency)
- **3002**: Remote app (depends on shared)
- **3000**: Host (depends on both)

This order ensures dependencies are available when needed.

## Build and Production

### Build Process

```bash
npm run build
```

This:
1. Compiles TypeScript to JavaScript
2. Bundles each app separately
3. Generates remoteEntry.js for exposed modules
4. Optimizes assets
5. Outputs to dist/ in each package

### Deployment Strategy

#### Option 1: Same Domain
```
https://example.com/           → Host
https://example.com/shared/    → Shared components
https://example.com/products/  → Remote app
```

#### Option 2: Different Domains (CDN)
```
https://app.example.com/              → Host
https://cdn.example.com/shared/       → Shared components
https://products.example.com/         → Remote app
```

## Performance Considerations

### Bundle Sizes

- **Shared**: ~50KB (components only)
- **Host**: ~150KB (includes routing)
- **Remote**: ~100KB (app logic + components)

### Optimization Techniques

1. **Code Splitting**: Each remote is a separate chunk
2. **Lazy Loading**: Load only what's needed
3. **Shared Dependencies**: React loaded once
4. **Tree Shaking**: Unused code removed
5. **Minification**: Production builds are minified

## Monitoring and Debugging

### Development Tools
- React DevTools for component inspection
- Network tab for module loading
- Vite dev server logs
- Browser console for errors

### Production Monitoring
- Track remote loading failures
- Monitor bundle sizes
- Measure page load times
- Track user navigation patterns

---

**Last Updated**: October 2024
