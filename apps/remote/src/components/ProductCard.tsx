import React, { Suspense, lazy } from 'react';
import './ProductCard.css';

// Lazy load shared components
const Button = lazy(() => import('shared/Button'));
const Card = lazy(() => import('shared/Card'));

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  quantity, 
  onAdd, 
  onRemove 
}) => {
  return (
    <Suspense fallback={<div className="loading-card">Loading...</div>}>
      <Card 
        hoverable
        className="product-card"
        footer={
          <div className="product-actions">
            {quantity > 0 ? (
              <div className="quantity-controls">
                <Button 
                  size="small" 
                  variant="secondary"
                  onClick={onRemove}
                >
                  -
                </Button>
                <span className="quantity">{quantity}</span>
                <Button 
                  size="small" 
                  onClick={onAdd}
                >
                  +
                </Button>
              </div>
            ) : (
              <Button 
                onClick={onAdd}
                size="small"
                style={{ width: '100%' }}
              >
                Add to Cart
              </Button>
            )}
          </div>
        }
      >
        <div className="product-content">
          <span className="category-badge">{product.category}</span>
          <h3 className="product-name">{product.name}</h3>
          <p className="product-description">{product.description}</p>
          <div className="product-price">${product.price.toFixed(2)}</div>
        </div>
      </Card>
    </Suspense>
  );
};

export default ProductCard;
