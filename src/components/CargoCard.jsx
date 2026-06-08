import { CheckCircle2, Weight, Box, Truck, Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { localized } from '../data/mockCargo'

export default function CargoCard({ cargo }) {
  const { lang, t } = useLanguage()

  return (
    <article className="cargo-card">
      <div className="cargo-card__header">
        <span className="cargo-card__icon">{cargo.icon}</span>
        {cargo.international && (
          <span className="badge badge--orange">
            <Globe size={12} />
            {t.recent.international}
          </span>
        )}
      </div>

      <h3 className="cargo-card__title">{localized(cargo.title, lang)}</h3>

      <div className="cargo-card__company">
        <span>{cargo.company}</span>
        {cargo.verified && (
          <CheckCircle2 size={14} className="cargo-card__verified" />
        )}
      </div>

      <div className="cargo-card__route">
        <div className="cargo-card__route-point">
          <span className="cargo-card__route-dot" />
          <span>{localized(cargo.from, lang)}</span>
        </div>
        <div className="cargo-card__route-line" />
        <div className="cargo-card__route-point">
          <span className="cargo-card__route-dot cargo-card__route-dot--end" />
          <span>{localized(cargo.to, lang)}</span>
        </div>
      </div>

      <div className="cargo-card__specs">
        <span><Weight size={14} /> {cargo.weight} т</span>
        <span><Box size={14} /> {cargo.volume} м³</span>
        <span><Truck size={14} /> {localized(cargo.bodyType, lang)}</span>
      </div>

      <div className="cargo-card__footer">
        <span className="cargo-card__price">
          {cargo.price} <small>{t.recent.perTrip}</small>
        </span>
        <button type="button" className="btn btn--primary btn--sm">
          {t.recent.showContact}
        </button>
      </div>
    </article>
  )
}
