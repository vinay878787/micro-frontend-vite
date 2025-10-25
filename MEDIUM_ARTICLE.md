# Building Micro Frontends with Vite, React, and Module Federation

## A Complete Guide to Scalable Frontend Architecture

---

## Introduction

In today's fast-paced development world, monolithic frontends are becoming bottlenecks. Teams step on each other's toes, deployments are risky, and scaling is a nightmare. Enter **Micro Frontends** - an architectural pattern that brings the benefits of microservices to the frontend world.

In this comprehensive guide, I'll walk you through building a complete micro frontend setup using **Vite**, **React 18**, **TypeScript**, and **Module Federation**. By the end, you'll have a production-ready architecture that allows independent development, deployment, and scaling of frontend applications.

### What You'll Build

- 🏠 **Shell Application**: Container that orchestrates everything
- 🛍️ **Product Catalog**: Independent micro frontend
- 🎨 **Shared Component Library**: Reusable UI components
- 🔌 **Module Federation**: Runtime code sharing
- 📦 **Complete Deployment Strategy**: From dev to production

**GitHub Repository**: [Link to your repo]

---

## Table of Contents

1. [What Are Micro Frontends?](#what-are-micro-frontends)
2. [Why Vite and Module Federation?](#why-vite)
3. [Architecture Overview](#architecture)
4. [Setting Up the Project](#setup)
5. [Building the Shared Component Library](#shared)
6. [Creating the Shell Application](#shell)
7. [Building a Remote Micro Frontend](#remote)
8. [Module Federation Configuration](#federation)
9. [Common Pitfalls and Solutions](#pitfalls)
10. [Deployment Strategies](#deployment)
11. [Conclusion](#conclusion)

---

## What Are Micro Frontends?

Micro frontends extend the concept of microservices to the frontend. Instead of a single monolithic frontend, you break it into smaller, independently deployable pieces.

### The Problem with Monoliths

```
Traditional Monolith:
┌─────────────────────────────────┐
│     One Giant Frontend App      │
│  - All teams work in one repo   │
│  - Deploy everything together   │
│  - Coordination nightmare       │
│  - Scaling is difficult         │
└─────────────────────────────────┘
```

### The Micro Frontend Solution

```
Micro Frontend Architecture:
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   Team A     │  │   Team B     │  │   Team C     │
│   Products   │  │   Cart       │  │   Checkout   │
│   Deploy     │  │   Deploy     │  │   Deploy     │
│   Indep.     │  │   Indep.     │  │   Indep.     │
└──────────────┘  └──────────────┘  └──────────────┘
        ↓                ↓                  ↓
        └────────────────┴──────────────────┘
                         ↓
              ┌──────────────────────┐
              │   Shell Container    │
              │   Loads All Apps     │
              └──────────────────────┘
```

### Key Benefits

1. **Team Autonomy**: Teams own their micro frontend end-to-end
2. **Independent Deployments**: Deploy without coordinating with other teams
3. **Technology Flexibility**: Each team can choose their stack (with caution)
4. **Scalability**: Scale development teams independently
5. **Fault Isolation**: If one micro frontend fails, others continue working

---

## Why Vite and Module Federation?

### Why Vite?

**Vite** is the next-generation build tool that offers:

- ⚡ **Lightning-fast HMR**: Updates in milliseconds
- 🚀 **Instant server start**: No bundling in dev mode
- 📦 **Optimized builds**: Rollup-based production builds
- 🎯 **Native ES modules**: Modern development experience

### Why Module Federation?

**Module Federation** (originally from Webpack 5) enables:

- 🔌 **Runtime code sharing**: No build-time coupling
- 📚 **Shared dependencies**: React loaded once, shared everywhere
- 🔄 **Dynamic imports**: Load micro frontends on demand
- 🎯 **Type safety**: Full TypeScript support

### The Challenge

Module Federation was built for Webpack, but we want Vite's speed. Enter `@originjs/vite-plugin-federation` - a Vite plugin that brings Module Federation to Vite.

---

## Architecture Overview

Here's what we'll build:

```
Project Structure:
micro-frontend-vite/
├── apps/
│   ├── shell/            # Container application (Port 3000)
│   │   ├── src/
│   │   ├── vite.config.ts
│   │   └── package.json
│   │
│   ├── products/         # Product catalog micro frontend (Port 3002)
│   │   ├── src/
│   │   ├── vite.config.ts
│   │   └── package.json
│   │
│   └── components/       # Shared component library (Port 3001)
│       ├── src/
│       │   └── components/
│       │       ├── Button.tsx
│       │       ├── Card.tsx
│       │       ├── Input.tsx
│       │       └── Header.tsx
│       ├── vite.config.ts
│       └── package.json
│
├── package.json          # Root workspace config
└── tsconfig.json         # Shared TypeScript config
```

### Communication Flow

```
Browser
  ↓
Shell App (3000)
  ├─→ Fetches components/remoteEntry.js (3001)
  │   ├─→ Loads Button, Card, Input, Header
  │
  └─→ Fetches products/remoteEntry.js (3002)
      ├─→ Loads Product Catalog App
      └─→ Product App also uses shared components (3001)
```

---

## Setting Up the Project

### Step 1: Initialize the Workspace

```bash
mkdir micro-frontend-vite
cd micro-frontend-vite
npm init -y
```

### Step 2: Configure npm Workspaces

**`package.json`:**

```json
{
  "name": "micro-frontend-vite",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "apps/*"
  ],
  "scripts": {
    "dev": "concurrently \"npm run dev:shell\" \"npm run dev:products\" \"npm run dev:components\"",
    "dev:shell": "npm run dev --workspace=shell",
    "dev:products": "npm run dev --workspace=products",
    "dev:components": "npm run dev --workspace=components",
    "build": "npm run build --workspaces"
  },
  "devDependencies": {
    "concurrently": "^8.2.2"
  }
}
```

**Key Points:**
- `workspaces`: Tells npm to manage all apps in `apps/` directory
- `concurrently`: Run all dev servers simultaneously
- Single `npm install` installs dependencies for all apps

### Step 3: Shared TypeScript Configuration

**`tsconfig.json`:**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

---

## Building the Shared Component Library

The shared component library is the **foundation**. Both shell and products micro frontend will consume these components.

### Why Start with Shared?

In Module Federation, you need to build and serve the shared library **before** other apps can consume it. Think of it as publishing a package, but at runtime.

### Step 1: Create Package Structure

```bash
mkdir -p apps/components/src/components
```

### Step 2: Package Configuration

**`apps/components/package.json`:**

```json
{
  "name": "components",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite build && vite preview --port 3001 --strictPort",
    "build": "tsc && vite build"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@originjs/vite-plugin-federation": "^1.3.5",
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    "typescript": "^5.3.3",
    "vite": "^5.0.8"
  }
}
```

**⚠️ Important Note:** 

Notice the dev script: `"dev": "vite build && vite preview"`

This is **not a typo**! Here's why:

```
Regular Vite Dev Mode:
├─ Serves source files directly
├─ Fast HMR
└─ ❌ Doesn't generate remoteEntry.js properly

Build + Preview Mode:
├─ Builds the app first (generates dist/)
├─ Generates remoteEntry.js in dist/assets/
├─ Serves the built files
└─ ✅ Module Federation works correctly
```

This is a limitation of `@originjs/vite-plugin-federation` - it doesn't properly generate `remoteEntry.js` in regular dev mode.

### Step 3: Vite Configuration with Module Federation

**`apps/components/vite.config.ts`:**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'components',              // Unique identifier
      filename: 'remoteEntry.js',      // Entry point file
      exposes: {
        // Map external path to internal file
        './Button': './src/components/Button',
        './Card': './src/components/Card',
        './Input': './src/components/Input',
        './Header': './src/components/Header'
      },
      shared: ['react', 'react-dom']   // Shared dependencies
    })
  ],
  build: {
    modulePreload: false,  // Required for federation
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
  server: {
    port: 3001,
    strictPort: true,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*'  // Allow cross-origin requests
    }
  }
})
```

**Breaking Down the Configuration:**

1. **`name: 'components'`**: Unique identifier for this micro frontend
2. **`filename: 'remoteEntry.js'`**: The manifest file that lists all exposed modules
3. **`exposes`**: Maps public paths to internal files
   ```typescript
   './Button': './src/components/Button'
   // Other apps import like: import Button from 'components/Button'
   ```
4. **`shared`**: Dependencies that should be singletons
   - React MUST be a singleton (only one instance in the browser)
   - Prevents loading multiple versions

### Step 4: Creating Reusable Components

Let's create a professional Button component:

**`apps/components/src/components/Button.tsx`:**

```typescript
import React from 'react';
import './Button.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'medium', 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <button 
      className={`btn btn-${variant} btn-${size} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
```

**`apps/components/src/components/Button.css`:**

```css
.btn {
  font-family: inherit;
  font-weight: 500;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-secondary {
  background: #f0f0f0;
  color: #333;
}

.btn-danger {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.btn-small {
  padding: 6px 12px;
  font-size: 14px;
}

.btn-medium {
  padding: 10px 20px;
  font-size: 16px;
}

.btn-large {
  padding: 14px 28px;
  font-size: 18px;
}
```

**Design Principles:**

1. **Extend HTML attributes**: `extends React.ButtonHTMLAttributes` preserves native functionality
2. **TypeScript props**: Clear API with type safety
3. **CSS in separate file**: Better organization and code splitting
4. **Flexible variants**: Multiple use cases covered

Similarly, create `Card.tsx`, `Input.tsx`, and `Header.tsx` following the same pattern.

---

## Creating the Shell Application

The shell (or container or host) is the main application that loads and orchestrates micro frontends.

### Step 1: Package Configuration

**`apps/shell/package.json`:**

```json
{
  "name": "shell",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.21.1"
  },
  "devDependencies": {
    "@originjs/vite-plugin-federation": "^1.3.5",
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    "typescript": "^5.3.3",
    "vite": "^5.0.8"
  }
}
```

**Note**: Shell uses regular `"dev": "vite"` because it only **consumes** remotes, it doesn't **expose** anything.

### Step 2: Vite Configuration

**`apps/shell/vite.config.ts`:**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      remotes: {
        // Map name to remoteEntry.js URL
        components: 'http://localhost:3001/assets/remoteEntry.js',
        products: 'http://localhost:3002/assets/remoteEntry.js'
      },
      shared: ['react', 'react-dom', 'react-router-dom']
    })
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
  server: {
    port: 3000,
    strictPort: true,
    cors: true
  }
})
```

**Key Differences:**
- **No `exposes`**: Shell doesn't expose anything
- **Has `remotes`**: Points to other micro frontends
- **Includes `react-router-dom` in shared**: Shell provides routing

### Step 3: TypeScript Declarations

To get TypeScript autocomplete for remote modules:

**`apps/shell/src/vite-env.d.ts`:**

```typescript
/// <reference types="vite/client" />

declare module 'components/Button' {
  import { FC } from 'react';
  export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'small' | 'medium' | 'large';
    children: React.ReactNode;
  }
  const Button: FC<ButtonProps>;
  export default Button;
}

declare module 'components/Card' {
  import { FC, ReactNode } from 'react';
  export interface CardProps {
    title?: string;
    children: ReactNode;
    footer?: ReactNode;
    className?: string;
    hoverable?: boolean;
  }
  const Card: FC<CardProps>;
  export default Card;
}

// ... declarations for Input, Header, and products/App
```

### Step 4: Main Application

**`apps/shell/src/App.tsx`:**

```typescript
import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Lazy load shared components
const Button = lazy(() => import('components/Button'));
const Card = lazy(() => import('components/Card'));
const Header = lazy(() => import('components/Header'));

// Lazy load remote micro frontend
const ProductsApp = lazy(() => import('products/App'));

// Local home page component
import HomePage from './pages/HomePage';

function App() {
  return (
    <div className="app">
      <Suspense fallback={<div className="loading">Loading header...</div>}>
        <Header 
          title="Micro Frontend Shell" 
          subtitle="Container application loading remote modules"
          actions={
            <Suspense fallback={<span>...</span>}>
              <Button variant="secondary" size="small">Settings</Button>
            </Suspense>
          }
        />
      </Suspense>
      
      <nav className="nav">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/products" className="nav-link">Products</Link>
      </nav>

      <div className="content">
        <Suspense fallback={
          <div className="loading-container">
            <div className="loading">Loading page...</div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products/*" element={<ProductsApp />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}

export default App;
```

**Important Patterns:**

1. **Lazy Loading**: All remote modules use `React.lazy()`
   ```typescript
   const Button = lazy(() => import('components/Button'));
   ```

2. **Suspense Boundaries**: Every lazy-loaded component needs Suspense
   ```typescript
   <Suspense fallback={<Loading />}>
     <Button>Click</Button>
   </Suspense>
   ```

3. **Route Wildcards**: Remote apps can have their own routes
   ```typescript
   <Route path="/products/*" element={<ProductsApp />} />
   ```

---

## Building a Remote Micro Frontend

The products micro frontend is an independent application that can run standalone OR embedded in the shell.

### Configuration

**`apps/products/vite.config.ts`:**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'products',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './src/App'  // Expose main App component
      },
      remotes: {
        // Products also uses shared components!
        components: 'http://localhost:3001/assets/remoteEntry.js'
      },
      shared: ['react', 'react-dom']
    })
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
  server: {
    port: 3002,
    strictPort: true,
    cors: true
  }
})
```

**Dual Role:**
- **Exposes** `./App` so shell can load it
- **Consumes** shared components library

### Products Application

**`apps/products/src/App.tsx`:**

```typescript
import React, { Suspense, lazy, useState } from 'react';
import './App.css';

// Use shared components
const Button = lazy(() => import('components/Button'));
const Card = lazy(() => import('components/Card'));
const Input = lazy(() => import('components/Input'));

// Local component
import ProductCard from './components/ProductCard';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    description: 'High-quality wireless headphones',
    category: 'Electronics'
  },
  // ... more products
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<number[]>([]);

  const filteredProducts = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="products-app">
      <Suspense fallback={<div>Loading...</div>}>
        <Card title="Search Products">
          <Input
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Card>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={() => setCart([...cart, product.id])}
            />
          ))}
        </div>
      </Suspense>
    </div>
  );
}

export default App;
```

---

## Module Federation Configuration Deep Dive

Let's understand what's happening under the hood:

### 1. Remote Entry Point

When you build with Module Federation, it generates `remoteEntry.js`:

```javascript
// Simplified remoteEntry.js
const moduleMap = {
  './Button': () => import('./Button.js'),
  './Card': () => import('./Card.js'),
  // ...
};

export function get(module) {
  return moduleMap[module]();
}

export function init(shared) {
  // Initialize shared dependencies
}
```

### 2. Loading Flow

```
1. Shell App loads
   ↓
2. Encounters: import('components/Button')
   ↓
3. Fetches: http://localhost:3001/assets/remoteEntry.js
   ↓
4. remoteEntry.js provides module manifest
   ↓
5. Shell calls: remoteEntry.get('./Button')
   ↓
6. remoteEntry returns Button module
   ↓
7. Shell renders Button component
```

### 3. Dependency Sharing

```javascript
// Both apps configure:
shared: ['react', 'react-dom']

// At runtime:
1. Shell loads React 18.2.0
2. Components library requests React
3. Module Federation checks:
   - Is React already loaded? YES
   - Is version compatible? YES
   - Use existing React instance
4. Only ONE copy of React in browser ✅
```

---

## Common Pitfalls and Solutions

### Pitfall 1: Wrong URL Path

**Problem:**
```typescript
// ❌ Wrong - dev mode uses root path
remotes: {
  components: 'http://localhost:3001/remoteEntry.js'
}
```

**Solution:**
```typescript
// ✅ Correct - build mode uses /assets/ path
remotes: {
  components: 'http://localhost:3001/assets/remoteEntry.js'
}
```

### Pitfall 2: CORS Errors

**Problem:**
```
Failed to fetch dynamically imported module
```

**Solution:**
Add CORS headers in vite.config.ts:
```typescript
server: {
  cors: true,
  headers: {
    'Access-Control-Allow-Origin': '*'
  }
}
```

### Pitfall 3: React Version Mismatch

**Problem:**
Multiple React instances loaded, hooks break

**Solution:**
Ensure ALL apps use the same React version:
```json
// In every package.json
"dependencies": {
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

### Pitfall 4: Missing Suspense

**Problem:**
```
Error: A component suspended while responding to synchronous input
```

**Solution:**
Always wrap lazy imports in Suspense:
```typescript
<Suspense fallback={<Loading />}>
  <Button>Click</Button>
</Suspense>
```

### Pitfall 5: TypeScript Errors

**Problem:**
```
Cannot find module 'components/Button'
```

**Solution:**
Add module declarations in `vite-env.d.ts`

---

## Deployment Strategies

### Production Build

```bash
# Update remoteEntry.js URLs for production
# apps/shell/vite.config.ts
remotes: {
  components: 'https://components.example.com/assets/remoteEntry.js',
  products: 'https://products.example.com/assets/remoteEntry.js'
}

# Build all apps
npm run build

# Deploy each dist/ folder separately
```

### Deployment Options

**1. Static Hosting (Netlify/Vercel)**
- Deploy each app to separate subdomain
- Update remote URLs
- Configure CORS

**2. Docker + Kubernetes**
- Each micro frontend in its own container
- Service mesh for routing
- Independent scaling

**3. CDN with Environment Variables**
```typescript
remotes: {
  components: `${import.meta.env.VITE_COMPONENTS_URL}/assets/remoteEntry.js`
}
```

---

## Conclusion

Congratulations! You've built a production-ready micro frontend architecture. Here's what you've learned:

### Key Takeaways

1. **Modularity**: Break large frontends into manageable pieces
2. **Independence**: Teams can develop and deploy independently
3. **Code Sharing**: Share dependencies without duplication
4. **Type Safety**: Full TypeScript support across boundaries
5. **Performance**: Lazy loading and code splitting built-in

### When to Use Micro Frontends

**✅ Good Fit:**
- Large organizations with multiple teams
- Independent deployment requirements
- Different release cycles for different features
- Need for technology flexibility

**❌ Not Ideal:**
- Small teams or simple applications
- Tight coupling between features
- Limited infrastructure for deployment
- Performance-critical single-page apps

### Next Steps

1. **Add Error Boundaries**: Handle remote loading failures gracefully
2. **Implement State Management**: Share state between micro frontends
3. **Add Authentication**: Centralized auth with token passing
4. **Set Up Monitoring**: Track module loading and performance
5. **Create E2E Tests**: Test cross-app user flows

### Resources

- [GitHub Repository](your-repo-link)
- [Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [Vite Plugin Federation](https://github.com/originjs/vite-plugin-federation)
- [Micro Frontends Website](https://micro-frontends.org/)

---

## About the Author

[Your bio and social links]

---

**Did you find this helpful? Give it a clap 👏 and follow for more architecture deep dives!**

**Questions? Drop them in the comments below! 💬**

---

## Appendix: Complete Code Structure

```
micro-frontend-vite/
├── apps/
│   ├── shell/
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   │   └── HomePage.tsx
│   │   │   ├── App.tsx
│   │   │   ├── App.css
│   │   │   ├── main.tsx
│   │   │   └── vite-env.d.ts
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   │
│   ├── products/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   └── ProductCard.tsx
│   │   │   ├── App.tsx
│   │   │   ├── App.css
│   │   │   ├── main.tsx
│   │   │   └── vite-env.d.ts
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   │
│   └── components/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Button.tsx
│       │   │   ├── Button.css
│       │   │   ├── Card.tsx
│       │   │   ├── Card.css
│       │   │   ├── Input.tsx
│       │   │   ├── Input.css
│       │   │   ├── Header.tsx
│       │   │   ├── Header.css
│       │   │   └── index.ts
│       │   ├── App.tsx
│       │   ├── App.css
│       │   └── main.tsx
│       ├── index.html
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
│
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

**Happy coding! 🚀**
