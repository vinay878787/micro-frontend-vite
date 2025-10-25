# Shared Components Library

A reusable component library that can be consumed by all micro frontend applications.

## 🎨 Components

### Button
A versatile button component with multiple variants and sizes.

**Features:**
- Three variants: primary, secondary, danger
- Three sizes: small, medium, large
- Smooth animations and hover effects
- Full TypeScript support

**Usage:**
```tsx
import Button from 'shared/Button';

<Button variant="primary" size="medium" onClick={handleClick}>
  Click Me
</Button>
```

### Card
A flexible card component for displaying content with optional header and footer.

**Features:**
- Optional title header
- Optional footer for actions
- Hoverable animation effect
- Custom className support

**Usage:**
```tsx
import Card from 'shared/Card';

<Card 
  title="Card Title"
  hoverable
  footer={<Button>Action</Button>}
>
  Your content here
</Card>
```

### Input
A form input component with label, error states, and helper text.

**Features:**
- Label support
- Error state with error message
- Helper text
- Full HTML input attributes
- Focus animations

**Usage:**
```tsx
import Input from 'shared/Input';

<Input
  label="Email"
  type="email"
  placeholder="your@email.com"
  error="Invalid email"
  helperText="We'll never share your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

### Header
An application header component with title, subtitle, and actions.

**Features:**
- Main title
- Optional subtitle
- Action buttons area
- Responsive design
- Gradient background

**Usage:**
```tsx
import Header from 'shared/Header';

<Header
  title="My Application"
  subtitle="Welcome message"
  actions={<Button>Login</Button>}
/>
```

## 🚀 Running Standalone

```bash
npm run dev
```

Access at: http://localhost:3001

## 🔧 Module Federation Config

This package **exposes** the following modules:

```typescript
{
  './Button': './src/components/Button',
  './Card': './src/components/Card',
  './Input': './src/components/Input',
  './Header': './src/components/Header'
}
```

## 📦 Building

```bash
npm run build
```

## 🎯 Adding New Components

1. Create component in `src/components/`
2. Create corresponding CSS file
3. Export from `src/components/index.ts`
4. Add to `exposes` in `vite.config.ts`
5. Update consuming apps' type declarations

## 📝 Notes

- All components use CSS for styling (no CSS-in-JS)
- Components are lazy-loadable
- Fully typed with TypeScript
- No external UI library dependencies
