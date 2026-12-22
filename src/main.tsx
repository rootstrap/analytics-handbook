import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { restoreLocale } from './lib/i18n'
import './styles/tokens.css'
import './styles/base.css'
import './styles/views.css'

// made with love by Jasu
console.log('%cAnalytics Handbook', 'font:700 14px Poppins,sans-serif;color:#f6ff7a')
console.log('%cmade with love by Jasu', 'color:#969699')

restoreLocale()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
