import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import LandingPage from './LandingPage.tsx'
import './index.css'

// Check if we're on the app page (via query param) or landing page
const urlParams = new URLSearchParams(window.location.search)
const showApp = urlParams.get('app') === 'true'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {showApp ? <App /> : <LandingPage />}
  </React.StrictMode>,
)

