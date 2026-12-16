import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Homepage from './pages/Homepage.jsx'
import AboutPage from './pages/About.jsx'
import TeamPage from './pages/Team.jsx'

const currentPath = window.location.pathname.replace(/\/+$/, '')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {currentPath === '/about-us' ? (
      <AboutPage />
    ) : currentPath === '/our-team' ? (
      <TeamPage />
    ) : (
      <Homepage />
    )}
  </StrictMode>,
)
