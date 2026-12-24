import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './Layout'
import Home from './Home'
import Events from './Events'
import EventDetails from './EventDetails'
import Favorites from './Favorites'
import AddEvent from './AddEvent'
import NotFound from './NotFound'
import data from './events.json'
import { getData, saveData } from './storage'

const EVENTS_KEY = 'campus:events:v1'
const FAVORITES_KEY = 'campus:favorites:v1'

function App() {
  const [myEvents, setMyEvents] = useState(() => getData(EVENTS_KEY))
  const [favorites, setFavorites] = useState(() => getData(FAVORITES_KEY))

  const allEvents = [...data, ...myEvents]

  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      const updated = favorites.filter((item) => item !== id)
      setFavorites(updated)
      saveData(FAVORITES_KEY, updated)
    } else {
      const updated = [...favorites, id]
      setFavorites(updated)
      saveData(FAVORITES_KEY, updated)
    }
  }

  function addEvent(newEvent) {
    const event = { ...newEvent, id: Date.now(), program: [] }
    const updated = [...myEvents, event]

    if (!saveData(EVENTS_KEY, updated)) {
      return null
    }

    setMyEvents(updated)
    return event.id
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home events={allEvents} />} />
        <Route path="events" element={<Events events={allEvents} />} />
        <Route
          path="events/:id"
          element={
            <EventDetails
              events={allEvents}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="favorites"
          element={
            <Favorites
              events={allEvents}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />
        <Route path="add" element={<AddEvent addEvent={addEvent} />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
