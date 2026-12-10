import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Production'da sayfalar prerender edilmiş gelir → mevcut HTML'i hydrate et; dev'de boş kök → normal render.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
