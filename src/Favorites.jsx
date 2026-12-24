import { Link } from 'react-router-dom'
import EventCard from './EventCard'
import { eventsWord, sortEvents } from './eventUtils'

function Favorites({ events, favorites, toggleFavorite }) {
  const saved = events.filter((event) => favorites.includes(event.id))
  const savedEvents = sortEvents(saved)

  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">Избранное</h1>
        {savedEvents.length > 0 && (
          <span className="page-count">
            {savedEvents.length} {eventsWord(savedEvents.length)}
          </span>
        )}
      </div>

      {savedEvents.length > 0 ? (
        <div className="event-list">
          {savedEvents.map((event) => (
            <EventCard key={event.id} event={event} onRemove={toggleFavorite} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>Здесь пока пусто</h2>
          <p>Открывайте мероприятия в афише и добавляйте в избранное, чтобы не потерять.</p>
          <Link to="/events" className="btn btn-primary">
            Перейти в афишу
          </Link>
        </div>
      )}
    </div>
  )
}

export default Favorites
