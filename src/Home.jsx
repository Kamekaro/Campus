import { Link } from 'react-router-dom'
import EventCard from './EventCard'
import { sortEvents } from './eventUtils'

function Home({ events }) {
  const now = new Date()
  const futureEvents = sortEvents(events).filter(function (event) {
    return new Date(event.date + 'T' + event.time) >= now
  })
  const soon = futureEvents.slice(0, 3)

  return (
    <div>
      <section className="home-intro">
        <span className="eyebrow">Афиша кампуса</span>
        <h1>Что происходит в кампусе</h1>
        <p className="lead">
          Лекции, спорт, концерты и другие события университета собраны в одном месте.
          Выбирайте, что понравилось, сохраняйте в избранное и добавляйте свои мероприятия.
        </p>
        <div className="intro-actions">
          <Link to="/events" className="btn btn-primary">
            Смотреть афишу
          </Link>
          <Link to="/add" className="btn btn-outline">
            Добавить мероприятие
          </Link>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Ближайшие мероприятия</h2>
          <Link to="/events" className="section-link">
            Вся афиша →
          </Link>
        </div>

        {soon.length > 0 ? (
          <div className="event-list">
            {soon.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h2>Пока ничего не запланировано</h2>
            <p>Загляните в афишу позже или добавьте своё мероприятие.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default Home
