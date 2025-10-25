# Remote Application - Product Catalog

An independent micro frontend application demonstrating a product catalog with shopping cart functionality.

## 🎯 Purpose

This application demonstrates:
- Independent micro frontend that can be developed separately
- Consumption of shared components
- Standalone and embedded operation modes
- Real-world feature implementation (e-commerce)

## 🏗️ Architecture

```
Remote App (Port 3002)
├── Exposes App component to host
├── Consumes shared components from port 3001
├── Can run standalone or embedded
└── Independent deployment
```

## 🚀 Running

### Standalone Mode
```bash
npm run dev
```
Access at: http://localhost:3002

### Embedded Mode
Run within the host application at http://localhost:3000/remote

## 📦 Features

### Product Catalog
- Display products in grid layout
- Search functionality by name or category
- Category badges
- Product descriptions and pricing

### Shopping Cart
- Add/remove items
- Quantity management
- Real-time cart total
- Cart badge in header

### Shared Components Usage
- Uses Button from shared library
- Uses Card for product display
- Uses Input for search
- All components loaded dynamically

## 🔧 Module Federation Config

This application both **exposes** and **consumes**:

**Exposes:**
```typescript
{
  './App': './src/App'
}
```

**Consumes:**
```typescript
remotes: {
  shared: 'http://localhost:3001/assets/remoteEntry.js'
}
```

## 🎨 Components

### ProductCard
Custom component that uses shared Card and Button components to display product information.

**Features:**
- Product details display
- Add to cart functionality
- Quantity controls
- Price formatting
- Category badge

## 🔑 Key Files

- `src/App.tsx` - Main application with product catalog
- `src/components/ProductCard.tsx` - Product display component
- `src/vite-env.d.ts` - TypeScript declarations for shared components
- `vite.config.ts` - Module Federation configuration

## 📝 Development Tips

### Adding Products
Edit the `PRODUCTS` array in `src/App.tsx`:

```typescript
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Product Name',
    price: 99.99,
    description: 'Product description',
    category: 'Category'
  }
];
```

### Customizing Styling
- Main styles: `src/App.css`
- ProductCard styles: `src/components/ProductCard.css`
- Uses gradient background for differentiation

## 🚀 Deployment Considerations

1. **Standalone Deployment**: Can be deployed independently
2. **URL Updates**: Update shared component URL in `vite.config.ts`
3. **Port Configuration**: Ensure unique port in production
4. **Remote Entry**: Expose remoteEntry.js at `/assets/remoteEntry.js`
5. **CORS**: Configure CORS headers if needed

## 🎯 Future Enhancements

- Persistent cart (localStorage)
- Product detail pages
- Checkout process
- Product filtering
- Sort functionality
- Product images
- Pagination

## 📝 Notes

- Designed to work independently or within host
- Shares React/ReactDOM with other apps
- No circular dependencies
- Clear component boundaries
