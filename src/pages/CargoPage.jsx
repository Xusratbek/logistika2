import { useState } from 'react'
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import FiltersSidebar from '../components/FiltersSidebar'
import CargoListItem from '../components/CargoListItem'
import { useLanguage } from '../context/LanguageContext'
import { cargoListings } from '../data/mockCargo'

export default function CargoPage() {
  const { t } = useLanguage()
  const [activeFilters, setActiveFilters] = useState([
    t.cargo.tent,
    'FTL',
    t.cargo.verified,
  ])
  const [currentPage, setCurrentPage] = useState(1)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const removeFilter = (filter) => {
    setActiveFilters((prev) => prev.filter((f) => f !== filter))
  }

  const handleApplyFilters = (filters) => {
    setActiveFilters(filters)
    setFiltersOpen(false)
  }

  const pages = [1, 2, 3, 4, '...', 7]

  return (
    <div className="cargo-page">
      <div className="container cargo-page__inner">
        <div className={`filters-panel${filtersOpen ? ' filters-panel--open' : ''}`}>
          <div
            className="filters-panel__backdrop"
            onClick={() => setFiltersOpen(false)}
            aria-hidden="true"
          />
          <FiltersSidebar
            onApply={handleApplyFilters}
            onClose={() => setFiltersOpen(false)}
          />
        </div>

        <main className="cargo-page__main">
          <div className="cargo-page__toolbar">
            <p className="cargo-page__count">
              {t.cargo.found} <strong>124</strong> {t.cargo.listings}
            </p>
            <div className="cargo-page__toolbar-actions">
              <button
                type="button"
                className="cargo-page__filter-toggle"
                onClick={() => setFiltersOpen(true)}
              >
                <SlidersHorizontal size={18} />
                <span>{t.cargo.filters}</span>
                {activeFilters.length > 0 && (
                  <span className="cargo-page__filter-count">{activeFilters.length}</span>
                )}
              </button>
              <select className="cargo-page__sort" defaultValue="newest">
                <option value="newest">{t.cargo.sort}</option>
              </select>
            </div>
          </div>

          {activeFilters.length > 0 && (
            <div className="filter-chips">
              {activeFilters.map((filter) => (
                <span key={filter} className="filter-chip">
                  {filter}
                  <button type="button" onClick={() => removeFilter(filter)} aria-label="Remove filter">
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="cargo-list">
            {cargoListings.map((cargo) => (
              <CargoListItem key={cargo.id} cargo={cargo} />
            ))}
          </div>

          <nav className="pagination" aria-label="Pagination">
            <button type="button" className="pagination__btn" disabled={currentPage === 1}>
              <ChevronLeft size={18} />
            </button>
            {pages.map((page, i) => (
              <button
                key={i}
                type="button"
                className={`pagination__btn${page === currentPage ? ' pagination__btn--active' : ''}${page === '...' ? ' pagination__btn--dots' : ''}${page === '...' || page === 4 ? ' pagination__btn--hide-sm' : ''}`}
                onClick={() => typeof page === 'number' && setCurrentPage(page)}
                disabled={page === '...'}
              >
                {page}
              </button>
            ))}
            <button type="button" className="pagination__btn">
              <ChevronRight size={18} />
            </button>
          </nav>
        </main>
      </div>
    </div>
  )
}
