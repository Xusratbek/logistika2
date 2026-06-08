import { useLanguage } from '../context/LanguageContext'

export default function PlaceholderPage({ titleKey }) {
  const { t } = useLanguage()
  const title = titleKey ? t.nav[titleKey] ?? t.footer[titleKey] : 'Page'

  return (
    <div className="placeholder-page">
      <div className="container">
        <h1>{title}</h1>
        <p>Coming soon</p>
      </div>
    </div>
  )
}
