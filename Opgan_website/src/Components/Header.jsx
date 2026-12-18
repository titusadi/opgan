import { useState } from 'react'
import './Header.css'

const menuGroups = [
  {
    label: 'About OPGAN',
    links: [
      { label: 'About us', href: `${import.meta.env.BASE_URL}about-us` },
      { label: 'Our team', href: `${import.meta.env.BASE_URL}our-team` },
    ],
  },
  {
    label: 'Media & Events',
    links: [
      { label: 'Photo Gallery', href: 'https://opgan.org.ng/#photo-gallery' },
      { label: 'Oil Palm TV', href: 'https://opgan.org.ng/#oil-palm-tv' },
      { label: 'Oil Palm Radio', href: 'https://opgan.org.ng/#oil-palm-radio' },
      {
        label: 'Newsletters',
        href: 'mailto:info@opgan.org.ng?subject=OPGAN%20Newsletter',
      },
    ],
  },
]

const utilityLinks = [
  { label: 'Press Releases', href: `${import.meta.env.BASE_URL}press-releases` },
  { label: 'Articles', href: 'https://opgan.org.ng/#articles' },
]

function SearchButton({ searchOpen, onClick }) {
  return (
    <button
      className="header-icon-button search-toggle"
      type="button"
      aria-label={searchOpen ? 'Close search' : 'Open search'}
      aria-expanded={searchOpen}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {searchOpen ? (
          <path d="m6 6 12 12M18 6 6 18" />
        ) : (
          <>
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </>
        )}
      </svg>
    </button>
  )
}

function MenuGroups({ expandedMenu, setExpandedMenu, onNavigate, location }) {
  return menuGroups.map((group, index) => {
    const isExpanded = expandedMenu === group.label
    const menuId = `${location}-submenu-${index}`
    const isDesktop = location === 'desktop'

    return (
      <div
        className={`navigation-group${isExpanded ? ' is-expanded' : ''}`}
        key={group.label}
        onMouseEnter={
          isDesktop ? () => setExpandedMenu(group.label) : undefined
        }
        onMouseLeave={
          isDesktop ? () => setExpandedMenu('') : undefined
        }
        onBlur={
          isDesktop
            ? (event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setExpandedMenu('')
                }
              }
            : undefined
        }
      >
        <button
          className="navigation-link navigation-group-toggle"
          type="button"
          aria-expanded={isExpanded}
          aria-controls={menuId}
          onClick={() => {
            if (isDesktop) {
              setExpandedMenu(group.label)
              return
            }

            setExpandedMenu((current) =>
              current === group.label ? '' : group.label,
            )
          }}
          onFocus={isDesktop ? () => setExpandedMenu(group.label) : undefined}
        >
          <span>{group.label}</span>
        </button>
        {isExpanded && (
          <div className="navigation-submenu" id={menuId}>
            {group.links.map((link) => (
              <a
                href={link.href}
                key={link.label}
                onClick={onNavigate}
                {...(link.href.startsWith('http')
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    )
  })
}

function Header({ logo }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [expandedMenu, setExpandedMenu] = useState('')

  const closeMenu = () => {
    setMenuOpen(false)
    setExpandedMenu('')
  }

  const renderSearch = (inputId) => (
    <form
      className="site-search"
      action="https://opgan.org.ng/"
      method="get"
      role="search"
    >
      <label className="visually-hidden" htmlFor={inputId}>
        Search OPGAN
      </label>
      <input
        id={inputId}
        name="s"
        type="search"
        placeholder="Search OPGAN"
        autoFocus
      />
    </form>
  )

  return (
    <>
      <header className="site-header">
      <div className="header-top">
        <a
          className="brand"
          href={`${import.meta.env.BASE_URL}`}
          aria-label="OPGAN home"
          onClick={closeMenu}
        >
          <img src={logo} alt="Oil Palm Growers' Association of Nigeria" />
        </a>

        <div className="header-utilities">
          {utilityLinks.map((link) => (
            <a
              className="utility-link"
              href={link.href}
              key={link.label}
              {...(link.href.startsWith('http')
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
            >
              {link.label}
            </a>
          ))}
          <a
            className="register-button"
            href={`${import.meta.env.BASE_URL}membership-registration`}
          >
            Register
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mobile-header-actions">
          {searchOpen && renderSearch('mobile-search-input')}
          <SearchButton
            searchOpen={searchOpen}
            onClick={() => setSearchOpen((isOpen) => !isOpen)}
          />
          <button
            className={`header-icon-button mobile-menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMenuOpen((isOpen) => !isOpen)
              setSearchOpen(false)
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="mobile-navigation"
          id="mobile-navigation"
          aria-label="Main navigation"
        >
          <a
            className="navigation-link"
            href={`${import.meta.env.BASE_URL}`}
            onClick={closeMenu}
          >
            Home
          </a>
          <MenuGroups
            expandedMenu={expandedMenu}
            setExpandedMenu={setExpandedMenu}
            onNavigate={closeMenu}
            location="mobile"
          />
          <a
            className="navigation-link"
            href={`${import.meta.env.BASE_URL}#market-insight`}
            onClick={closeMenu}
          >
            Market Statistics
          </a>
          <a
            className="navigation-link"
            href="https://opgan.org.ng/contacts/"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Contacts
          </a>
          <div className="mobile-utility-links">
            {utilityLinks.map((link) => (
              <a
                className="navigation-link"
                href={link.href}
                key={link.label}
                onClick={closeMenu}
                {...(link.href.startsWith('http')
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {})}
              >
                {link.label}
              </a>
            ))}
            <a
              className="register-button"
              href={`${import.meta.env.BASE_URL}membership-registration`}
              onClick={closeMenu}
            >
              Register
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      )}
      </header>

      <div className="navigation-bar">
        <nav className="desktop-navigation" aria-label="Main navigation">
          <a className="navigation-link" href={`${import.meta.env.BASE_URL}`}>
            Home
          </a>
          <MenuGroups
            expandedMenu={expandedMenu}
            setExpandedMenu={setExpandedMenu}
            location="desktop"
          />
          <a
            className="navigation-link"
            href={`${import.meta.env.BASE_URL}#market-insight`}
          >
            Market Statistics
          </a>
          <a
            className="navigation-link"
            href="https://opgan.org.ng/contacts/"
            target="_blank"
            rel="noreferrer"
          >
            Contacts
          </a>
          {searchOpen && renderSearch('desktop-search-input')}
          <SearchButton
            searchOpen={searchOpen}
            onClick={() => setSearchOpen((isOpen) => !isOpen)}
          />
        </nav>
      </div>
    </>
  )
}

export default Header
