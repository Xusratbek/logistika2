import {
  CheckCircle2,
  Globe,
  Weight,
  Box,
  Truck,
  Phone,
  Eye,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { localized } from '../data/mockCargo'

export default function CargoListItem({ cargo }) {
  const { lang, t } = useLanguage()

  return (
    <article className={`cargo-list-item${cargo.promoted ? ' cargo-list-item--promoted' : ''}`}>
      {cargo.promoted && (
        <span className="cargo-list-item__promoted">{t.cargo.promoted}</span>
      )}

      <div className="cargo-list-item__icon-col">
        <span className="cargo-list-item__icon">{cargo.icon}</span>
        <time className="cargo-list-item__time">
          {t.cargo.today} {cargo.time}
        </time>
      </div>

      <div className="cargo-list-item__main">
        <div className="cargo-list-item__top">
          <h3>{localized(cargo.title, lang)}</h3>
          <div className="cargo-list-item__badges">
            {cargo.verified && (
              <span className="badge badge--green">
                <CheckCircle2 size={12} />
                {t.cargo.verified}
              </span>
            )}
            {cargo.international && (
              <span className="badge badge--orange">
                <Globe size={12} />
                {t.cargo.internationalBadge}
              </span>
            )}
          </div>
        </div>
        <p className="cargo-list-item__company">{cargo.company}</p>

        <div className="cargo-list-item__route">
          <div>
            <strong>{localized(cargo.from, lang)}</strong>
            <span>{localized(cargo.fromDate, lang)}</span>
          </div>
          <span className="cargo-list-item__arrow">→</span>
          <div>
            <strong>{localized(cargo.to, lang)}</strong>
            <span>{localized(cargo.toDate, lang)}</span>
          </div>
        </div>

        <div className="cargo-list-item__specs">
          <span><Weight size={14} /> {cargo.weight} т</span>
          <span><Box size={14} /> {cargo.volume} м³</span>
          <span><Truck size={14} /> {localized(cargo.bodyType, lang)}</span>
          <span>{cargo.loading}</span>
          {cargo.tir && <span>TIR</span>}
        </div>
      </div>

      <div className="cargo-list-item__aside">
        <p className="cargo-list-item__price">
          {cargo.price} <small>{t.cargo.perTrip}</small>
        </p>
        <button type="button" className="btn btn--primary">
          <Phone size={16} />
          {t.cargo.showContact}
        </button>
        <span className="cargo-list-item__views">
          <Eye size={14} />
          {cargo.views}
        </span>
      </div>
    </article>
  )
}
