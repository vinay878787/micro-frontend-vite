# Host Application

The main container application that loads and orchestrates remote micro frontends.

## 🎯 Purpose

The host application serves as:
- Main entry point for users
- Container for remote micro frontends
- Routing coordinator
- Shared navigation provider

## 🏗️ Architecture

```
Host (Port 3000)
├── Loads shared components from port 3001
├── Loads remote application from port 3002
├── Provides routing (React Router)
└── Manages navigation between micro frontends
```

## 🚀 Running

```bash
npm run dev
```

Access at: http://localhost:3000

## 📍 Routes

- `/` - Home page with component showcase
- `/remote/*` - Remote application (Product Catalog)

## 🔧 Module Federation Config

This application **consumes** remote modules:

```typescript
remotes: {
  shared: 'http://localhost:3001/assets/remoteEntry.js',
  remote: 'http://localhost:3002/assets/remoteEntry.js'
}
```

## 📦 Features

- **Dynamic Loading**: Lazy loads remote modules on demand
- **Suspense Boundaries**: Loading states for all remote content
- **Type Safety**: TypeScript declarations for remote modules
- **Navigation**: React Router for SPA experience
- **Error Boundaries**: Graceful error handling (can be enhanced)

## 🎨 Pages

### Home Page
- Demonstrates shared component usage
- Shows micro frontend architecture overview
- Interactive component examples
- Contact form with shared components

## 🔑 Key Files

- `src/App.tsx` - Main app component with routing
- `src/pages/HomePage.tsx` - Home page with examples
- `src/vite-env.d.ts` - TypeScript declarations for remotes
- `vite.config.ts` - Module Federation configuration

## 📝 Notes

- Must run shared and remote apps before host for development
- Update remote URLs for production deployment
- Add error boundaries for production use
- Consider loading indicators for better UX
