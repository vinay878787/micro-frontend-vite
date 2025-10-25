import React, { Suspense, lazy, useState } from 'react';
import './App.css';

// Lazy load shared components
const Button = lazy(() => import('shared/Button'));
const Card = lazy(() => import('shared/Card'));
const Input = lazy(() => import('shared/Input'));

// Local components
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
    description: 'High-quality wireless headphones with noise cancellation',
    category: 'Electronics'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 249.99,
    description: 'Feature-rich smartwatch with health tracking',
    category: 'Electronics'
  },
  {
    id: 3,
    name: 'Laptop Stand',
    price: 49.99,
    description: 'Ergonomic laptop stand for better posture',
    category: 'Accessories'
  },
  {
    id: 4,
    name: 'USB-C Hub',
    price: 39.99,
    description: 'Multi-port USB-C hub with 4K HDMI output',
    category: 'Accessories'
  }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<number[]>([]);

  const filteredProducts = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (id: number) => {
    setCart([...cart, id]);
  };

  const removeFromCart = (id: number) => {
    const index = cart.indexOf(id);
    if (index > -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
    }
  };

  const getItemCount = (id: number) => {
    return cart.filter(itemId => itemId === id).length;
  };

  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, id) => {
    const product = PRODUCTS.find(p => p.id === id);
    return sum + (product?.price || 0);
  }, 0);

  return (
    <div className="remote-app">
      <Suspense fallback={<div className="loading">Loading components...</div>}>
        <div className="remote-header">
          <div className="header-content">
            <h1>🛍️ Product Catalog</h1>
            <p className="subtitle">Remote Micro Frontend Application</p>
          </div>
          <div className="cart-info">
            <span className="cart-badge">
              🛒 {totalItems} items - ${totalPrice.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="remote-content">
          <Card title="Search Products" className="search-card">
            <Input
              placeholder="Search by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              helperText={`Showing ${filteredProducts.length} of ${PRODUCTS.length} products`}
            />
          </Card>

          {filteredProducts.length === 0 ? (
            <Card>
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <p>No products found matching "{searchTerm}"</p>
                <Button onClick={() => setSearchTerm('')} variant="secondary">
                  Clear Search
                </Button>
              </div>
            </Card>
          ) : (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={getItemCount(product.id)}
                  onAdd={() => addToCart(product.id)}
                  onRemove={() => removeFromCart(product.id)}
                />
              ))}
            </div>
          )}

          <Card 
            title="About This Remote App" 
            hoverable
            footer={
              <Button 
                onClick={() => alert('This is a standalone micro frontend!')}
                size="small"
              >
                Learn More
              </Button>
            }
          >
            <div className="info-section">
              <p>
                This is an <strong>independent micro frontend application</strong> that can be:
              </p>
              <ul>
                <li>✅ Developed independently with its own team</li>
                <li>✅ Deployed separately from the host application</li>
                <li>✅ Run standalone or embedded in the host</li>
                <li>✅ Share components from the common library</li>
              </ul>
              <p className="highlight">
                <strong>Port:</strong> 3002 | <strong>Type:</strong> Remote Module
              </p>
            </div>
          </Card>
        </div>
      </Suspense>
    </div>
  );
}

export default App;
