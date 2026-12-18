import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Homepage from './pages/Homepage.jsx'
import AboutPage from './pages/About.jsx'
import TeamPage from './pages/Team.jsx'
import PressReleasePage from './pages/Press-release.jsx'
import PalmOilArticlePage from './pages/PalmOilArticle.jsx'
import InuagurationPage from './pages/Inuaguration.jsx'
import MembershipRegistrationPage from './pages/MembershipRegistration.jsx'

const basePath = import.meta.env.BASE_URL.replace(/\/+$/, "");
const pathname = window.location.pathname;
const pathWithoutBase =
  basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
    ? pathname.slice(basePath.length)
    : pathname;
const currentPath = pathWithoutBase.replace(/\/+$/, "") || "/";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {currentPath === '/about-us' ? (
      <AboutPage />
    ) : currentPath === '/our-team' ? (
      <TeamPage />
    ) : currentPath === '/press-releases' ? (
      <PressReleasePage />
    ) : currentPath === '/2022/02/21/low-incentives-impede-palm-oil-growth' ? (
      <PalmOilArticlePage />
    ) : currentPath === '/2025/07/22/inauguration-of-the-interagency-committee-on-the-national-palm-oil-traceability-system-napots' ? (
      <InuagurationPage />
    ) : currentPath === '/membership-registration' ? (
      <MembershipRegistrationPage />
    ) : (
      <Homepage />
    )}
  </StrictMode>,
)
