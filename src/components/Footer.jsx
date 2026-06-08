import { Link } from 'react-router-dom'
import { Truck, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-icon">
              <Truck size={20} />
            </span>
            <span>{t.siteName}</span>
          </div>
          <p className="footer__desc">{t.footer.about}</p>
        </div>

        <div className="footer__col">
          <h4>{t.footer.platform}</h4>
          <ul>
            <li><Link to="/gruzy">{t.nav.cargo}</Link></li>
            <li><Link to="/transport">{t.nav.transport}</Link></li>
            <li><Link to="/sklady">{t.nav.warehouses}</Link></li>
            <li><Link to="/gruzy">{t.stats.routes}</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>{t.footer.company}</h4>
          <ul>
            <li><Link to="/about">{t.footer.aboutUs}</Link></li>
            <li><Link to="/contacts">{t.footer.contacts}</Link></li>
            <li><Link to="/tariffs">{t.footer.tariffs}</Link></li>
            <li><Link to="/blog">{t.footer.blog}</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>{t.footer.legal}</h4>
          <ul>
            <li><Link to="/rules">{t.footer.rules}</Link></li>
            <li><Link to="/offer">{t.footer.offer}</Link></li>
            <li><Link to="/privacy">{t.footer.privacy}</Link></li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>{t.footer.copyright}</p>
        <div className="footer__social">
          <a href="https://t.me" target="_blank" rel="noreferrer" aria-label="Telegram">
            <Send size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
