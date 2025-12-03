import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import App from './App.jsx'
import './assets/styles/index.css'

/**
 * Entry point for the React application.
 *
 * Creates the React root and renders the App component wrapped with
 * StrictMode and BrowserRouter. Injects an accessible "skip to content"
 * anchor that targets the element with id "main-content" and becomes
 * visible when focused to assist keyboard and screen reader users.
 *
 * Side effects:
 * - Mounts the React tree into the DOM element with id "root".
 * - Imports global stylesheet from './assets/styles/index.css'.
 *
 * @file main.jsx
 * @module MainEntry
 * @requires react#StrictMode
 * @requires react-dom/client#createRoot
 * @requires react-router-dom#BrowserRouter
 * @requires ./App.jsx
 * @requires ./assets/styles/index.css
 *
 * @example
 * // The application is rendered into <div id="root"></div> and supports client-side routing.
 */

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
      {/* Enlace de salto accesible */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-700 text-white px-4 py-2 rounded z-50"
      >
        Saltar al contenido principal
      </a>
      
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </>
  </StrictMode>,
)
