import React from 'react';
import { createRoot } from 'react-dom/client';
import { LazyMotion, domAnimation } from 'framer-motion';
import './index.css';
import './design.js';
import './design.css';
import './phone.css';
import App from './App';

const container = document.getElementById('root');

if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <LazyMotion features={domAnimation} strict>
        <App />
      </LazyMotion>
    </React.StrictMode>
  );
}
