import { useState } from 'react'
import EventCard from './EventCard'
import { CATEGORIES, eventsWord, sortEvents } from './eventUtils'

function Events({ events }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  const text = search.trim().toLowerCase()
  const filtersActive = text !== '' || category !== 'all'

  const sorted = sortEvents(events)
  const filtered = sorted.filter(function (event) {
    const titleOk = event.title.toLowerCase().includes(text)
    const categoryOk = category === 'all' || event.category === category
    return titleOk && categoryOk
  })

  function resetFilters() {
    setSearch('')
    setCategory('all')
  }

  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">Афиша</h1>
        <span className="page-count">
          {filtered.length} {eventsWord(filtered.length)}
        </span>
      </div>

      <div className="filters">
        <input
          type="search"
          className="input search-input"
          placeholder="Поиск по названию"
          aria-label="Поиск по названию"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="input"
          aria-label="Категория"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">Все категории</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="btn btn-outline"
          onClick={resetFilters}
          disabled={!filtersActive}
        >
          Сбросить
        </button>
      </div>

      {filtered.length > 0 ? (
        <div className="event-list">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>Ничего не нашлось</h2>
          <p>Попробуйте изменить запрос или выбрать другую категорию.</p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Сбросить фильтры
          </button>
        </div>
      )}
    </div>
  )
}

export default Events
