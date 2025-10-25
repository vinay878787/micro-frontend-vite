import React, { Suspense, lazy, useState } from 'react';
import './HomePage.css';

// Lazy load shared components
const Button = lazy(() => import('shared/Button'));
const Card = lazy(() => import('shared/Card'));
const Input = lazy(() => import('shared/Input'));

const HomePage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Form submitted!\nName: ${name}\nEmail: ${email}`);
  };

  return (
    <div className="home-page">
      <Suspense fallback={<div className="loading">Loading components...</div>}>
        <Card title="Welcome to Micro Frontend Architecture" hoverable>
          <p className="intro-text">
            This is the <strong>Host Application</strong> that demonstrates the power of 
            micro frontend architecture using Vite, TypeScript, and React.
          </p>
          <div className="features">
            <h3>Key Features:</h3>
            <ul>
              <li>🎨 Shared component library accessible to all applications</li>
              <li>🔌 Module Federation for runtime integration</li>
              <li>⚡ Lightning-fast development with Vite</li>
              <li>📦 Independent deployment of micro frontends</li>
              <li>🎯 Type-safe with TypeScript</li>
            </ul>
          </div>
        </Card>

        <div className="cards-grid">
          <Card title="Using Shared Components" hoverable>
            <p>
              All components below are loaded from the shared components library
              using Module Federation. They can be used by any micro frontend in the system.
            </p>
            <div className="button-showcase">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="danger">Danger Button</Button>
            </div>
          </Card>

          <Card 
            title="Contact Form Example" 
            hoverable
            footer={
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <Button 
                  variant="secondary" 
                  size="small"
                  onClick={() => {
                    setName('');
                    setEmail('');
                  }}
                >
                  Clear
                </Button>
                <Button 
                  size="small"
                  onClick={handleSubmit}
                >
                  Submit
                </Button>
              </div>
            }
          >
            <form onSubmit={handleSubmit} className="contact-form">
              <Input
                label="Name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                helperText="Your full name"
              />
              <Input
                label="Email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                helperText="We'll never share your email"
              />
            </form>
          </Card>
        </div>

        <Card title="Architecture Overview" hoverable>
          <div className="architecture">
            <h4>How it works:</h4>
            <ol>
              <li>
                <strong>Shared Library (Port 3001):</strong> Exposes reusable components 
                that can be consumed by any application
              </li>
              <li>
                <strong>Host Application (Port 3000):</strong> The main container that 
                loads and orchestrates remote micro frontends
              </li>
              <li>
                <strong>Remote Application (Port 3002):</strong> An independent micro frontend 
                that can be developed, tested, and deployed separately
              </li>
              <li>
                <strong>Module Federation:</strong> Enables runtime sharing of code between 
                applications without bundling them together
              </li>
            </ol>
            <p className="note">
              <strong>Note:</strong> Navigate to the "Remote App" tab to see a separately 
              built micro frontend running within this host application.
            </p>
          </div>
        </Card>
      </Suspense>
    </div>
  );
};

export default HomePage;
