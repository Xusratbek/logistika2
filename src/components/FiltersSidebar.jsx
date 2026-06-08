import { useState } from 'react'
import { Calendar, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function FiltersSidebar({ onApply, onClose }) {
  const { t } = useLanguage()
  const [transportType, setTransportType] = useState('all')
  const [loading, setLoading] = useState({ ftl: true, ltl: false, partial: false })
  const [bodyTypes, setBodyTypes] = useState({ tent: true, reefer: false, container: false, dump: false, platform: false })
  const [verifiedOnly, setVerifiedOnly] = useState(true)

  const toggleLoading = (key) => {
    setLoading((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleBodyType = (key) => {
    setBodyTypes((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleReset = () => {
    setTransportType('all')
    setLoading({ ftl: false, ltl: false, partial: false })
    setBodyTypes({ tent: false, reefer: false, container: false, dump: false, platform: false })
    setVerifiedOnly(false)
    onApply([])
  }

  const handleApply = () => {
    const filters = []
    if (bodyTypes.tent) filters.push(t.cargo.tent)
    if (loading.ftl) filters.push('FTL')
    if (verifiedOnly) filters.push(t.cargo.verified)
    onApply(filters)
  }

  return (
    <aside className="filters">
      <div className="filters__header">
        <h2>{t.cargo.filters}</h2>
        <div className="filters__header-actions">
          <button type="button" className="filters__reset" onClick={handleReset}>
            {t.cargo.reset}
          </button>
          {onClose && (
            <button type="button" className="filters__close" onClick={onClose} aria-label="Close filters">
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <div className="filters__group">
        <label className="filters__label">{t.cargo.from}</label>
        <input type="text" className="filters__input" placeholder={t.cargo.cityPlaceholder} />
      </div>

      <div className="filters__group">
        <label className="filters__label">{t.cargo.to}</label>
        <input type="text" className="filters__input" placeholder={t.cargo.cityPlaceholder} />
      </div>

      <div className="filters__group">
        <span className="filters__label">{t.cargo.transportType}</span>
        <div className="filters__radios">
          {[
            { id: 'all', label: t.cargo.all },
            { id: 'domestic', label: t.cargo.domestic },
            { id: 'international', label: t.cargo.international },
          ].map((opt) => (
            <label key={opt.id} className="filters__radio">
              <input
                type="radio"
                name="transportType"
                checked={transportType === opt.id}
                onChange={() => setTransportType(opt.id)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filters__group">
        <span className="filters__label">{t.cargo.loading}</span>
        <div className="filters__checkboxes">
          {[
            { id: 'ftl', label: t.cargo.ftl },
            { id: 'ltl', label: t.cargo.ltl },
            { id: 'partial', label: t.cargo.partial },
          ].map((opt) => (
            <label key={opt.id} className="filters__checkbox">
              <input
                type="checkbox"
                checked={loading[opt.id]}
                onChange={() => toggleLoading(opt.id)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filters__group">
        <span className="filters__label">{t.cargo.bodyType}</span>
        <div className="filters__checkboxes">
          {[
            { id: 'tent', label: t.cargo.tent },
            { id: 'reefer', label: t.cargo.reefer },
            { id: 'container', label: t.cargo.container },
            { id: 'dump', label: t.cargo.dump },
            { id: 'platform', label: t.cargo.platform },
          ].map((opt) => (
            <label key={opt.id} className="filters__checkbox">
              <input
                type="checkbox"
                checked={bodyTypes[opt.id]}
                onChange={() => toggleBodyType(opt.id)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filters__group">
        <span className="filters__label">{t.cargo.weight}</span>
        <div className="filters__range">
          <input type="number" className="filters__input" placeholder={t.cargo.weightFrom} />
          <input type="number" className="filters__input" placeholder={t.cargo.weightTo} />
        </div>
      </div>

      <div className="filters__group">
        <label className="filters__label">{t.cargo.readyDate}</label>
        <div className="filters__date">
          <Calendar size={16} />
          <input type="date" className="filters__input" />
        </div>
      </div>

      <div className="filters__toggle">
        <span>{t.cargo.verifiedOnly}</span>
        <button
          type="button"
          role="switch"
          aria-checked={verifiedOnly}
          className={`toggle${verifiedOnly ? ' toggle--on' : ''}`}
          onClick={() => setVerifiedOnly(!verifiedOnly)}
        >
          <span className="toggle__thumb" />
        </button>
      </div>

      <button type="button" className="btn btn--primary filters__apply" onClick={handleApply}>
        {t.cargo.apply}
      </button>
    </aside>
  )
}
