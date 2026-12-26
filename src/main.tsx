import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/app';
import { ThemeProvider } from '@/components/theme-provider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { registerServiceWorker } from '@/lib/register-service-worker';
import './index.css';

registerServiceWorker();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider delay={300}>
        <App />
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
);
