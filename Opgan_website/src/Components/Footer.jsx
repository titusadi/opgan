import logo from '../assets/logos/opgan_logo.png'
import footerImage from '../assets/home/footer-img.jpg'
import './Footer.css'

const aboutLinks = [
  { label: 'Contact us', href: 'https://opgan.org.ng/contacts/' },
  { label: 'Connect', href: 'https://opgan.org.ng/#' },
  { label: 'Subscribe', href: 'https://opgan.org.ng/#' },
  { label: 'Terms of use', href: 'https://opgan.org.ng/#' },
  { label: 'Sitemap', href: 'https://opgan.org.ng/#' },
]

const resourceLinks = [
  { label: 'Careers', href: 'https://opgan.org.ng/#' },
  { label: 'Newsroom', href: `${import.meta.env.BASE_URL}press-releases` },
  { label: 'Case Studies', href: 'https://opgan.org.ng/#' },
  { label: 'Disclosures', href: 'https://opgan.org.ng/#' },
  { label: 'Webmail', href: 'https://opgan.org.ng:2096/' },
]

function ContactIcon({ name }) {
  const paths = {
    location: (
      <>
        <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.2" />
      </>
    ),
    phone: (
      <path d="M6.6 3.5 9.2 3l1.5 4-2 1.6a15 15 0 0 0 6.7 6.7l1.6-2 4 1.5-.5 2.6a3 3 0 0 1-3.3 2.4A17.5 17.5 0 0 1 4.2 7a3 3 0 0 1 2.4-3.5Z" />
    ),
    mail: (
      <>
        <path d="m3 5 9 7 9-7" />
        <path d="M4 5h16v14H4z" />
      </>
    ),
  }

  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      {paths[name]}
    </svg>
  )
}

export function SocialIcon({ name }) {
  const content = {
    twitter: <path d="M19.9 7.1v.5c0 5-3.8 10.8-10.8 10.8-2.1 0-4.1-.6-5.8-1.7h.9c1.7 0 3.3-.6 4.5-1.6a3.8 3.8 0 0 1-3.5-2.6c.2 0 .5.1.7.1.4 0 .7 0 1.1-.1a3.8 3.8 0 0 1-3-3.7v-.1c.5.3 1.1.5 1.8.5a3.8 3.8 0 0 1-1.2-5.1 10.8 10.8 0 0 0 7.8 4 4 4 0 0 1-.1-.9 3.8 3.8 0 0 1 6.6-2.6c.8-.2 1.5-.5 2.1-.8-.3.8-.8 1.4-1.5 1.9.7-.1 1.3-.3 1.9-.5-.4.7-.9 1.3-1.5 1.8Z" />,
    facebook: <path d="M13.5 20v-7.3h2.5l.4-2.9h-2.9V8c0-.8.2-1.3 1.4-1.3h1.6V4.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.1v2.9h2.5V20h2.9Z" />,
    linkedin: <path d="M7.1 9.1H4.2V20h2.9V9.1ZM5.7 4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM19.8 13.7c0-3.3-1.8-4.8-4.2-4.8a3.6 3.6 0 0 0-3.2 1.8V9.1H9.5V20h2.9v-5.4c0-1.4.3-2.8 2-2.8s1.8 1.6 1.8 2.9V20h2.9l.7-6.3Z" />,
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      {content[name]}
    </svg>
  )
}

function Footer() {
  const handleNewsletterSubmit = (event) => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    const subject = encodeURIComponent('OPGAN newsletter subscription')
    const body = encodeURIComponent(`Please add ${email} to the OPGAN newsletter.`)
    window.location.href = `mailto:info@opgan.org.ng?subject=${subject}&body=${body}`
  }

  return (
    <footer className="site-footer">
      <div
        className="footer-main"
        style={{ '--footer-background': `url("${footerImage}")` }}
      >
        <div className="footer-content">
          <section aria-label="About OPGAN" className="footer-brand">
            <a className="footer-logo" href={`${import.meta.env.BASE_URL}`}>
              <img src={logo} alt="OPGAN - Oil Palm Growers' Association of Nigeria" />
            </a>
            <p>
              We strengthen Nigeria’s oil palm industry through coordination,
              market connections, and fair trade across the value chain.
            </p>
            <div aria-label="Social media" className="footer-socials">
              {['twitter', 'facebook', 'linkedin'].map((name) => (
                <a
                  aria-label={`OPGAN on ${name}`}
                  href="https://opgan.org.ng/#"
                  key={name}
                  rel="noreferrer"
                  target="_blank"
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </section>

          <nav aria-label="About us" className="footer-links">
            <h2>About Us</h2>
            <div className="footer-link-columns">
              {[aboutLinks, resourceLinks].map((links, index) => (
                <ul key={index}>
                  {links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </nav>

          <section aria-label="Contact OPGAN" className="footer-contact">
            <h2>Contacts</h2>
            <ul>
              <li>
                <ContactIcon name="location" />
                <p>
                  <span>Visit Us</span>
                  <strong>No 5, Yedseram Street, Maitama, Abuja.</strong>
                </p>
              </li>
              <li>
                <ContactIcon name="phone" />
                <p>
                  <span>Have Any Questions?</span>
                  <a href="tel:+2348100001623">+234 810-000-1623</a>
                </p>
              </li>
              <li>
                <ContactIcon name="mail" />
                <p>
                  <span>Mail Us</span>
                  <a href="mailto:info@opgan.org.ng">info@opgan.org.ng</a>
                </p>
              </li>
            </ul>
          </section>

          <section aria-label="Newsletter" className="footer-newsletter">
            <h2>Subscribe</h2>
            <p className="footer-newsletter-intro">
              Get updates from OPGAN on the latest news, events, and industry
              information.
            </p>
            <form onSubmit={handleNewsletterSubmit}>
              <label className="visually-hidden" htmlFor="footer-email">
                Your email address
              </label>
              <input
                autoComplete="email"
                id="footer-email"
                name="email"
                placeholder="Your Email *"
                required
                type="email"
              />
              <button aria-label="Subscribe by email" type="submit">
                <span aria-hidden="true">→</span>
              </button>
            </form>
            <p className="footer-newsletter-note">
              Subscribe to our newsletter and stay up to date with OPGAN.
            </p>
          </section>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Copyright © {new Date().getFullYear()} Oil Palm Growers’ Association of
          Nigeria. All Rights Reserved.
        </p>
      </div>

      <button
        aria-label="Back to top"
        className="footer-back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        type="button"
      >
        ↑
      </button>
    </footer>
  )
}

export default Footer