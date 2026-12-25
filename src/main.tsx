import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/app';
import { ThemeProvider } from '@/components/theme-provider';
import { registerServiceWorker } from '@/lib/register-service-worker';
import './index.css';

registerServiceWorker();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
