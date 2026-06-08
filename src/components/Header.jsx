import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Truck, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Header() {
  const { lang, setLang, t } = useLanguage()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { to: '/gruzy', label: t.nav.cargo },
    { to: '/transport', label: t.nav.transport },
    { to: '/sklady', label: t.nav.warehouses },
    { to: '/about', label: t.nav.about },
  ]

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className={`header${menuOpen ? ' header--menu-open' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">
            <Truck size={20} />
          </span>
          <span className="header__logo-text">{t.siteName}</span>
        </Link>

        <nav className="header__nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`header__nav-link${location.pathname === link.to ? ' header__nav-link--active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <div className="lang-switcher">
            <button
              type="button"
              className={`lang-switcher__btn${lang === 'ru' ? ' lang-switcher__btn--active' : ''}`}
              onClick={() => setLang('ru')}
            >
              RU
            </button>
            <span className="lang-switcher__sep">|</span>
            <button
              type="button"
              className={`lang-switcher__btn${lang === 'uz' ? ' lang-switcher__btn--active' : ''}`}
              onClick={() => setLang('uz')}
            >
              UZ
            </button>
          </div>
          <button type="button" className="btn btn--ghost btn--sm">
            {t.auth.login}
          </button>
          <button type="button" className="btn btn--primary btn--sm">
            {t.auth.register}
          </button>
        </div>

        <button
          type="button"
          className="header__burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : (
            <>
              <span />
              <span />
              <span />
            </>
          )}
        </button>
      </div>

      <div
        className="header__mobile-backdrop"
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <div className="header__mobile-panel">
        <nav className="header__mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`header__mobile-link${location.pathname === link.to ? ' header__mobile-link--active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header__mobile-actions">
          <div className="lang-switcher lang-switcher--mobile">
            <button
              type="button"
              className={`lang-switcher__btn${lang === 'ru' ? ' lang-switcher__btn--active' : ''}`}
              onClick={() => setLang('ru')}
            >
              RU
            </button>
            <span className="lang-switcher__sep">|</span>
            <button
              type="button"
              className={`lang-switcher__btn${lang === 'uz' ? ' lang-switcher__btn--active' : ''}`}
              onClick={() => setLang('uz')}
            >
              UZ
            </button>
          </div>
          <button type="button" className="btn btn--ghost">
            {t.auth.login}
          </button>
          <button type="button" className="btn btn--primary">
            {t.auth.register}
          </button>
        </div>
      </div>
    </header>
  )
}
