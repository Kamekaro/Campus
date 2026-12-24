import { Link, useParams } from 'react-router-dom'
import { formatDate, getCategoryClass } from './eventUtils'

function EventDetails({ events, favorites, toggleFavorite }) {
  const { id } = useParams()
  const event = events.find((item) => String(item.id) === id)

  if (!event) {
    return (
      <div className="empty">
        <h2>Мероприятие не найдено</h2>
        <p>Возможно, ссылка устарела или такого мероприятия нет в афише.</p>
        <Link to="/events" className="btn btn-primary">
          Перейти в афишу
        </Link>
      </div>
    )
  }

  const inFavorites = favorites.includes(event.id)

  return (
    <div>
      <Link to="/events" className="back-link">
        ← Назад к афише
      </Link>

      <article className="detail-card">
        <span className={getCategoryClass(event.category)}>{event.category}</span>
        <h1>{event.title}</h1>

        <div className="detail-meta">
          <div>
            <span className="meta-label">Дата</span>
            <span className="meta-value">{formatDate(event.date)}</span>
          </div>
          <div>
            <span className="meta-label">Время</span>
            <span className="meta-value">{event.time}</span>
          </div>
          <div>
            <span className="meta-label">Место</span>
            <span className="meta-value">{event.location}</span>
          </div>
        </div>

        <div className="detail-actions">
          <button
            type="button"
            className={inFavorites ? 'btn btn-outline' : 'btn btn-primary'}
            aria-pressed={inFavorites}
            onClick={() => toggleFavorite(event.id)}
          >
            {inFavorites ? 'Убрать из избранного' : 'Добавить в избранное'}
          </button>
        </div>

        <section className="detail-section">
          <h2>Описание</h2>
          <p>{event.description}</p>
        </section>

        <section className="detail-section">
          <h2>Программа</h2>
          {event.program && event.program.length > 0 ? (
            <ul className="program">
              {event.program.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>Программа пока не указана.</p>
          )}
        </section>
      </article>
    </div>
  )
}

export default EventDetails
