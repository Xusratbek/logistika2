import { Link } from 'react-router-dom'
import { FileText, Search, Handshake, ArrowRight } from 'lucide-react'
import SearchWidget from '../components/SearchWidget'
import CargoCard from '../components/CargoCard'
import RouteChip from '../components/RouteChip'
import { useLanguage } from '../context/LanguageContext'
import { homeCargoCards, popularRoutes } from '../data/mockCargo'

const stats = [
  { value: '1240', key: 'ads' },
  { value: '380', key: 'carriers' },
  { value: '95', key: 'routes' },
  { value: '48', key: 'warehouses' },
]

const steps = [
  { num: 1, icon: FileText, titleKey: 'step1Title', descKey: 'step1Desc' },
  { num: 2, icon: Search, titleKey: 'step2Title', descKey: 'step2Desc' },
  { num: 3, icon: Handshake, titleKey: 'step3Title', descKey: 'step3Desc' },
]

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <span className="hero__badge">{t.hero.badge}</span>
          <h1 className="hero__title">{t.hero.title}</h1>
          <p className="hero__subtitle">{t.hero.subtitle}</p>
          <SearchWidget />
        </div>
      </section>

      <section className="stats">
        <div className="container stats__grid">
          {stats.map((stat) => (
            <div key={stat.key} className="stats__item">
              <span className="stats__value">{stat.value}</span>
              <span className="stats__label">{t.stats[stat.key]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">{t.recent.title}</h2>
            <Link to="/gruzy" className="section__link">
              {t.recent.all} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="cargo-grid">
            {homeCargoCards.map((cargo) => (
              <CargoCard key={cargo.id} cargo={cargo} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <h2 className="section__title">{t.routes.title}</h2>
          <div className="routes-swiper">
            <div className="routes-swiper__track">
              {popularRoutes.map((route) => (
                <RouteChip key={`${route.from.ru}-${route.to.ru}`} route={route} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__header section__header--center">
            <div>
              <h2 className="section__title">{t.howItWorks.title}</h2>
              <p className="section__subtitle">{t.howItWorks.subtitle}</p>
            </div>
          </div>
          <div className="steps-grid">
            {steps.map(({ num, icon: Icon, titleKey, descKey }) => (
              <div key={num} className="step-card">
                <span className="step-card__num">{num}</span>
                <div className="step-card__icon">
                  <Icon size={28} />
                </div>
                <h3>{t.howItWorks[titleKey]}</h3>
                <p>{t.howItWorks[descKey]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
