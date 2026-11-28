import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'
import { runCatalogueDiagnostics } from "./utils/catalogueDiagnostics";
import "bootstrap-icons/font/bootstrap-icons.css";

if (import.meta.env.DEV) {
  runCatalogueDiagnostics();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)
