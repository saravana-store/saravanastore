import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { runCatalogueDiagnostics } from "./utils/catalogueDiagnostics";
import "bootstrap-icons/font/bootstrap-icons.css";
if (import.meta.env.DEV) {
  runCatalogueDiagnostics();
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
