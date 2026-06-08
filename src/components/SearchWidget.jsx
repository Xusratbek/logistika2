import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Package, Truck, Warehouse, MapPin, Calendar, Search } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const tabs = [
  { id: 'cargo', icon: Package },
  { id: 'transport', icon: Truck },
  { id: 'warehouse', icon: Warehouse },
]

export default function SearchWidget() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('cargo')

  const tabLabels = {
    cargo: t.search.cargo,
    transport: t.search.transport,
    warehouse: t.search.warehouse,
  }

  const handleSearch = (e) => {
    e.preventDefault()
    navigate('/gruzy')
  }

  return (
    <div className="search-widget">
      <div className="search-widget__tabs">
        {tabs.map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`search-widget__tab${activeTab === id ? ' search-widget__tab--active' : ''}`}
            onClick={() => setActiveTab(id)}
          >
            <Icon size={18} />
            <span>{tabLabels[id]}</span>
          </button>
        ))}
      </div>

      <form className="search-widget__form" onSubmit={handleSearch}>
        <div className="search-widget__field">
          <MapPin size={18} className="search-widget__field-icon" />
          <input type="text" placeholder={t.search.from} />
        </div>
        <div className="search-widget__divider" />
        <div className="search-widget__field">
          <MapPin size={18} className="search-widget__field-icon" />
          <input type="text" placeholder={t.search.to} />
        </div>
        <div className="search-widget__divider" />
        <div className="search-widget__field">
          <Calendar size={18} className="search-widget__field-icon" />
          <input type="date" />
        </div>
        <button type="submit" className="btn btn--primary search-widget__btn">
          <Search size={18} />
          <span>{t.search.find}</span>
        </button>
      </form>
    </div>
  )
}
