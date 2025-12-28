import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import LandingPage from './LandingPage.tsx'
import SuccessPage from './SuccessPage.tsx'
import './index.css'

// Simple routing based on pathname
const pathname = window.location.pathname
const urlParams = new URLSearchParams(window.location.search)
const showApp = urlParams.get('app') === 'true'

let ComponentToRender

if (pathname === '/success') {
  ComponentToRender = SuccessPage
} else if (showApp) {
  ComponentToRender = App
} else {
  ComponentToRender = LandingPage
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ComponentToRender />
  </React.StrictMode>,
)

