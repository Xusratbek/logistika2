import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { localized } from '../data/mockCargo'

function Flag({ code, label }) {
  return (
    <img
      className="route-chip__flag"
      src={`https://flagcdn.com/w40/${code}.png`}
      srcSet={`https://flagcdn.com/w80/${code}.png 2x`}
      width={22}
      height={16}
      alt={label}
      loading="lazy"
    />
  )
}

export default function RouteChip({ route }) {
  const { lang } = useLanguage()

  return (
    <Link to="/gruzy" className="route-chip">
      <span className="route-chip__point">
        <Flag code={route.fromCode} label={route.fromCode} />
        <span className="route-chip__city">{localized(route.from, lang)}</span>
      </span>
      <ArrowRight size={14} className="route-chip__arrow" aria-hidden="true" />
      <span className="route-chip__point">
        <Flag code={route.toCode} label={route.toCode} />
        <span className="route-chip__city">{localized(route.to, lang)}</span>
      </span>
    </Link>
  )
}
