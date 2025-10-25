# Micro Frontend Architecture with Vite, TypeScript, and React

A complete micro frontend implementation using **Vite**, **TypeScript**, **React**, and **Module Federation**. This project demonstrates how to build scalable, independently deployable frontend applications that share components and can be developed by separate teams.

## 🏗️ Architecture Overview

This project consists of three main applications:

```
┌─────────────────────────────────────────────────────────────┐
│                     Host Application                         │
│                      (Port 3000)                             │
│  ┌────────────────────────────────────────────────────┐    │
│  │  - Main container application                       │    │
│  │  - Loads remote micro frontends                     │    │
│  │  - Provides navigation and routing                  │    │
│  │  - Consumes shared components                       │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                              │
                              │
            ┌─────────────────┴─────────────────┐
            │                                   │
            ▼                                   ▼
┌──────────────────────┐           ┌──────────────────────┐
│  Shared Components   │           │  Remote Application  │
│     (Port 3001)      │           │     (Port 3002)      │
├──────────────────────┤           ├──────────────────────┤
│  - Button            │           │  - Product Catalog   │
│  - Card              │           │  - Shopping Cart     │
│  - Input             │           │  - Uses Shared UI    │
│  - Header            │           │  - Independent App   │
└──────────────────────┘           └──────────────────────┘
```

## 📦 Project Structure

```
micro-frontend-vite/
├── apps/
│   ├── shared/              # Shared component library
│   │   ├── src/
│   │   │   ├── components/  # Reusable UI components
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   └── Header.tsx
│   │   │   ├── App.tsx      # Component showcase
│   │   │   └── main.tsx
│   │   ├── vite.config.ts   # Federation config (exposes)
│   │   └── package.json
│   │
│   ├── host/                # Host application
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   │   └── HomePage.tsx
│   │   │   ├── App.tsx      # Main app with routing
│   │   │   └── main.tsx
│   │   ├── vite.config.ts   # Federation config (remotes)
│   │   └── package.json
│   │
│   └── remote/              # Remote application
│       ├── src/
│       │   ├── components/
│       │   │   └── ProductCard.tsx
│       │   ├── App.tsx      # Product catalog app
│       │   └── main.tsx
│       ├── vite.config.ts   # Federation config (exposes)
│       └── package.json
│
├── package.json             # Root workspace config
├── tsconfig.json            # Shared TypeScript config
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

### Installation

1. **Clone the repository:**
   ```bash
   cd /Users/bhvinay/micro-frontend-vite
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Applications

#### Option 1: Run All Applications (Recommended)

Run all three applications concurrently:

```bash
npm run dev
```

This starts:
- **Shared Components**: http://localhost:3001
- **Host Application**: http://localhost:3000
- **Remote Application**: http://localhost:3002

#### Option 2: Run Individual Applications

Run each application separately:

```bash
# Terminal 1 - Shared Components
npm run dev:shared

# Terminal 2 - Remote Application
npm run dev:remote

# Terminal 3 - Host Application
npm run dev:host
```

### Accessing the Applications

- **Host Application**: http://localhost:3000 (Main entry point)
- **Shared Components Showcase**: http://localhost:3001
- **Remote Application**: http://localhost:3002 (Standalone view)

## 🎯 Key Features

### 1. **Module Federation**
- Runtime code sharing between applications
- No bundling of shared code
- Independent deployments
- Version management of shared dependencies

### 2. **Shared Component Library**
- **Button**: Multiple variants (primary, secondary, danger) and sizes
- **Card**: Flexible card component with optional header/footer
- **Input**: Form input with label, error states, and helper text
- **Header**: Application header with title and action buttons

### 3. **Independent Development**
- Each application can be developed separately
- Separate teams can work on different micro frontends
- No circular dependencies
- Clear boundaries between applications

### 4. **Type Safety**
- Full TypeScript support
- Type declarations for remote modules
- Compile-time type checking

## 🔧 How It Works

### Module Federation Configuration

#### Shared Library (Exposes Components)

```typescript
// apps/shared/vite.config.ts
federation({
  name: 'shared',
  filename: 'remoteEntry.js',
  exposes: {
    './Button': './src/components/Button',
    './Card': './src/components/Card',
    './Input': './src/components/Input',
    './Header': './src/components/Header'
  },
  shared: ['react', 'react-dom']
})
```

#### Host Application (Consumes Remotes)

```typescript
// apps/host/vite.config.ts
federation({
  name: 'host',
  remotes: {
    shared: 'http://localhost:3001/assets/remoteEntry.js',
    remote: 'http://localhost:3002/assets/remoteEntry.js'
  },
  shared: ['react', 'react-dom', 'react-router-dom']
})
```

#### Remote Application (Exposes & Consumes)

```typescript
// apps/remote/vite.config.ts
federation({
  name: 'remote',
  filename: 'remoteEntry.js',
  exposes: {
    './App': './src/App'
  },
  remotes: {
    shared: 'http://localhost:3001/assets/remoteEntry.js'
  },
  shared: ['react', 'react-dom']
})
```

### Using Remote Components

In the host or remote applications:

```typescript
import React, { Suspense, lazy } from 'react';

// Lazy load components from shared library
const Button = lazy(() => import('shared/Button'));
const Card = lazy(() => import('shared/Card'));

function MyComponent() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Card title="My Card">
        <p>Content here</p>
        <Button variant="primary">Click me</Button>
      </Card>
    </Suspense>
  );
}
```

## 📚 Build and Deployment

### Development Mode

**Important Note:** Shared and Remote apps use **build + preview mode** in development because `@originjs/vite-plugin-federation` doesn't properly serve `remoteEntry.js` in regular Vite dev mode.

```bash
# Start all apps (shared and remote will build first, then serve)
npm run dev

# This runs:
# - Shared: vite build && vite preview (port 3001)
# - Remote: vite build && vite preview (port 3002)
# - Host: vite (regular dev mode, port 3000)
```

### Build for Production

```bash
# Build all applications
npm run build

# Or build individually
npm run build:shared   # Outputs to apps/shared/dist/
npm run build:host     # Outputs to apps/host/dist/
npm run build:remote   # Outputs to apps/remote/dist/
```

### Production Deployment Strategies

#### **Option 1: Static Hosting (Netlify, Vercel, S3)**

Deploy each application separately to different URLs:

```
Production URLs:
- Host:   https://app.example.com
- Shared: https://shared.example.com
- Remote: https://products.example.com
```

**Steps:**

1. **Update Remote URLs for Production**
   
   Before building, update `vite.config.ts` files:
   
   ```typescript
   // apps/host/vite.config.ts
   remotes: {
     shared: 'https://shared.example.com/assets/remoteEntry.js',
     remote: 'https://products.example.com/assets/remoteEntry.js'
   }
   
   // apps/remote/vite.config.ts
   remotes: {
     shared: 'https://shared.example.com/assets/remoteEntry.js'
   }
   ```

2. **Build All Apps**
   ```bash
   npm run build
   ```

3. **Deploy Each `dist/` Folder**
   - `apps/shared/dist/` → https://shared.example.com
   - `apps/remote/dist/` → https://products.example.com
   - `apps/host/dist/` → https://app.example.com

4. **Configure CORS Headers**
   
   On your hosting platform, add headers:
   ```
   Access-Control-Allow-Origin: *
   Access-Control-Allow-Methods: GET, POST, OPTIONS
   ```

#### **Option 2: Same Domain (Nginx/Apache)**

Deploy all apps under the same domain with different paths:

```
Production URLs:
- Host:   https://example.com/
- Shared: https://example.com/shared/
- Remote: https://example.com/products/
```

**Nginx Configuration Example:**

```nginx
server {
    listen 80;
    server_name example.com;

    # Host application
    location / {
        root /var/www/host;
        try_files $uri $uri/ /index.html;
        add_header Access-Control-Allow-Origin *;
    }

    # Shared components
    location /shared/ {
        alias /var/www/shared/;
        try_files $uri $uri/ /shared/index.html;
        add_header Access-Control-Allow-Origin *;
    }

    # Remote application
    location /products/ {
        alias /var/www/remote/;
        try_files $uri $uri/ /products/index.html;
        add_header Access-Control-Allow-Origin *;
    }
}
```

**Update vite.config.ts:**

```typescript
// apps/host/vite.config.ts
remotes: {
  shared: 'https://example.com/shared/assets/remoteEntry.js',
  remote: 'https://example.com/products/assets/remoteEntry.js'
}
```

#### **Option 3: CDN with Environment Variables (Recommended)**

Use environment variables for flexibility:

1. **Create `.env` files:**

   ```bash
   # apps/host/.env.production
   VITE_SHARED_URL=https://cdn.example.com/shared
   VITE_REMOTE_URL=https://products.example.com
   ```

2. **Update vite.config.ts:**

   ```typescript
   // apps/host/vite.config.ts
   export default defineConfig({
     plugins: [
       react(),
       federation({
         name: 'host',
         remotes: {
           shared: `${process.env.VITE_SHARED_URL || 'http://localhost:3001'}/assets/remoteEntry.js`,
           remote: `${process.env.VITE_REMOTE_URL || 'http://localhost:3002'}/assets/remoteEntry.js`
         },
         shared: ['react', 'react-dom', 'react-router-dom']
       })
     ]
   })
   ```

3. **Build with environment:**
   ```bash
   NODE_ENV=production npm run build
   ```

#### **Option 4: Docker Deployment**

```dockerfile
# Dockerfile for each app
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**docker-compose.yml:**

```yaml
version: '3.8'
services:
  shared:
    build: ./apps/shared
    ports:
      - "3001:80"
  
  remote:
    build: ./apps/remote
    ports:
      - "3002:80"
    depends_on:
      - shared
  
  host:
    build: ./apps/host
    ports:
      - "3000:80"
    depends_on:
      - shared
      - remote
```

### CI/CD Pipeline Example (GitHub Actions)

```yaml
name: Deploy Micro Frontends

on:
  push:
    branches: [main]

jobs:
  deploy-shared:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build:shared
      - uses: netlify/actions/cli@master
        with:
          args: deploy --dir=apps/shared/dist --prod
        env:
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SHARED_SITE_ID }}
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}

  deploy-remote:
    needs: deploy-shared
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build:remote
      - uses: netlify/actions/cli@master
        with:
          args: deploy --dir=apps/remote/dist --prod

  deploy-host:
    needs: [deploy-shared, deploy-remote]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build:host
      - uses: netlify/actions/cli@master
        with:
          args: deploy --dir=apps/host/dist --prod
```

### Production Checklist

- [ ] Update remote URLs in vite.config.ts
- [ ] Set up CORS headers
- [ ] Configure environment variables
- [ ] Test builds locally with `npm run preview`
- [ ] Set up SSL certificates (HTTPS required)
- [ ] Configure caching strategies
- [ ] Set up monitoring and error tracking
- [ ] Test cross-origin module loading
- [ ] Document rollback procedures
- [ ] Set up staging environment

## 🎨 Component Library

### Button Component

```tsx
<Button variant="primary" size="medium" onClick={() => {}}>
  Click Me
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'danger'
- `size`: 'small' | 'medium' | 'large'
- All standard button HTML attributes

### Card Component

```tsx
<Card 
  title="Card Title" 
  hoverable
  footer={<Button>Action</Button>}
>
  Card content
</Card>
```

**Props:**
- `title`: Optional card title
- `hoverable`: Enable hover effects
- `footer`: Optional footer content
- `className`: Additional CSS classes

### Input Component

```tsx
<Input
  label="Email"
  placeholder="your@email.com"
  error="Invalid email"
  helperText="We'll never share your email"
/>
```

**Props:**
- `label`: Input label
- `error`: Error message
- `helperText`: Helper text below input
- All standard input HTML attributes

### Header Component

```tsx
<Header
  title="My Application"
  subtitle="Welcome message"
  actions={<Button>Login</Button>}
/>
```

**Props:**
- `title`: Main title (required)
- `subtitle`: Optional subtitle
- `actions`: Action buttons or elements

## 🔑 Key Concepts Explained

### 1. **Workspace Structure**
- Uses npm workspaces for monorepo management
- Each package is independently versioned
- Shared dependencies are hoisted to root

### 2. **Module Federation**
- Webpack 5 feature ported to Vite via `@originjs/vite-plugin-federation`
- Enables runtime module sharing
- No build-time bundling of federated modules
- Dynamic remote loading

### 3. **Lazy Loading**
- All remote components use React.lazy()
- Suspense boundaries for loading states
- Reduces initial bundle size
- Improves performance

### 4. **Type Safety**
- TypeScript declarations for remote modules
- Type checking across boundaries
- IDE autocomplete for remote components

## 🎯 Benefits of This Architecture

1. **Independent Deployment**: Each micro frontend can be deployed separately
2. **Team Autonomy**: Different teams can own different micro frontends
3. **Technology Flexibility**: Each app can use different versions (with caution)
4. **Incremental Updates**: Update one app without touching others
5. **Fault Isolation**: If one micro frontend fails, others continue working
6. **Code Sharing**: Share common components without duplication
7. **Faster Development**: Teams work in parallel without conflicts
8. **Better Performance**: Load only what's needed, when it's needed

## 🛠️ Development Tips

### Adding New Shared Components

1. Create component in `apps/shared/src/components/`
2. Export from `apps/shared/src/components/index.ts`
3. Add to exposes in `apps/shared/vite.config.ts`
4. Add TypeScript declaration in consuming apps

### Creating New Remote Apps

1. Copy the remote package structure
2. Update `vite.config.ts` with unique name and port
3. Add remote URL to host's `vite.config.ts`
4. Add TypeScript declarations in host

### Debugging

- Each app can run standalone for easier debugging
- Use browser dev tools to inspect module loading
- Check network tab for remote entry files
- Verify ports are not conflicting

## 📝 Common Issues and Solutions

### Port Conflicts
**Problem**: Port already in use  
**Solution**: Change port in `vite.config.ts` and update remote URLs

### Remote Not Loading
**Problem**: Remote module fails to load  
**Solution**: Ensure all apps are running and URLs are correct

### Type Errors
**Problem**: TypeScript errors for remote modules  
**Solution**: Update `vite-env.d.ts` with proper type declarations

### Shared Dependencies Mismatch
**Problem**: Multiple versions of React loaded  
**Solution**: Ensure consistent versions in all package.json files

## 🎓 Learning Resources

- [Vite Documentation](https://vitejs.dev/)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Micro Frontend Architecture](https://micro-frontends.org/)
- [@originjs/vite-plugin-federation](https://github.com/originjs/vite-plugin-federation)

## 📄 License

MIT

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Built with ❤️ using Vite, TypeScript, and React**
