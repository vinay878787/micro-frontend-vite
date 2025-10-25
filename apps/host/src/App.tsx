import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Lazy load shared components
const Button = lazy(() => import('shared/Button'));
const Card = lazy(() => import('shared/Card'));
const Header = lazy(() => import('shared/Header'));

// Lazy load remote app
const RemoteApp = lazy(() => import('remote/App'));

// Local component
import HomePage from './pages/HomePage';

function App() {
  return (
    <div className="app">
      <Suspense fallback={
        <div style={{ padding: '20px' }}>
          <div className="loading">Loading header...</div>
        </div>
      }>
        <Header 
          title="Micro Frontend Host" 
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
        <Link to="/remote" className="nav-link">Remote App</Link>
      </nav>

      <div className="content">
        <Suspense fallback={
          <div className="loading-container">
            <div className="loading">Loading page...</div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/remote/*" element={<RemoteApp />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}

export default App;
