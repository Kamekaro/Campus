import { Link } from 'react-router-dom'
import { getCategoryClass, getDateParts } from './eventUtils'

function EventCard({ event, onRemove }) {
  const { day, month } = getDateParts(event.date)

  return (
    <article className="event-card">
      <div className="event-date">
        <span className="event-date-day">{day}</span>
        <span className="event-date-month">{month}</span>
      </div>

      <div className="event-body">
        <div className="event-top">
          <span className={getCategoryClass(event.category)}>{event.category}</span>
          <span className="event-time">{event.time}</span>
        </div>

        <h3 className="event-title">
          <Link to={'/events/' + event.id}>{event.title}</Link>
        </h3>

        <p className="event-place">{event.location}</p>

        {onRemove && (
          <div className="event-actions">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onRemove(event.id)}
            >
              Убрать из избранного
            </button>
          </div>
        )}
      </div>
    </article>
  )
}

export default EventCard
