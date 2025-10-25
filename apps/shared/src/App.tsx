import React, { useState } from 'react';
import Button from './components/Button';
import Card from './components/Card';
import Input from './components/Input';
import Header from './components/Header';
import './App.css';

function App() {
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="app">
      <Header 
        title="Shared Components Library" 
        subtitle="Reusable components for micro frontend applications"
        actions={
          <>
            <Button variant="secondary" size="small">Login</Button>
            <Button size="small">Sign Up</Button>
          </>
        }
      />
      
      <div className="container">
        <h2>Component Showcase</h2>
        
        <Card title="Button Components" hoverable>
          <div className="component-demo">
            <div>
              <h4>Variants</h4>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </div>
            
            <div>
              <h4>Sizes</h4>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                <Button size="small">Small</Button>
                <Button size="medium">Medium</Button>
                <Button size="large">Large</Button>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Input Components" hoverable>
          <div className="component-demo">
            <Input 
              label="Standard Input"
              placeholder="Enter text here..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              helperText="This is a helper text"
            />
            
            <Input 
              label="Email Input"
              type="email"
              placeholder="your@email.com"
            />
            
            <Input 
              label="Error State"
              placeholder="This has an error"
              error="This field is required"
            />
            
            <Input 
              label="Disabled Input"
              placeholder="Can't edit this"
              disabled
            />
          </div>
        </Card>

        <Card 
          title="Card with Footer" 
          hoverable
          footer={
            <div style={{ display: 'flex', gap: '12px' }}>
              <Button variant="secondary" size="small">Cancel</Button>
              <Button size="small">Save</Button>
            </div>
          }
        >
          <p>
            This card demonstrates the footer prop. Cards can have optional titles and footers,
            and can be made hoverable for interactive effects.
          </p>
        </Card>
      </div>
    </div>
  );
}

export default App;
