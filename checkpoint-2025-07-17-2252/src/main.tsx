import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ThirdwebProvider } from '@thirdweb-dev/react';
import { Sepolia } from '@thirdweb-dev/chains';

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <ThirdwebProvider 
    activeChain={Sepolia}
    clientId={import.meta.env.VITE_THIRDWEB_CLIENT_ID || 'placeholder'}
  >
    <App />
  </ThirdwebProvider>
); 