export const CATEGORIES = ['Учёба', 'Досуг', 'Спорт']

const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек']

export function formatDate(date) {
  const d = new Date(date + 'T00:00')
  return d.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function getDateParts(date) {
  const d = new Date(date + 'T00:00')
  return {
    day: d.getDate(),
    month: MONTHS_SHORT[d.getMonth()],
  }
}

export function sortEvents(events) {
  return [...events].sort(function (a, b) {
    const first = a.date + ' ' + a.time
    const second = b.date + ' ' + b.time
    if (first < second) return -1
    if (first > second) return 1
    return 0
  })
}

export function eventsWord(count) {
  const lastTwo = count % 100
  const last = count % 10

  if (lastTwo >= 11 && lastTwo <= 14) {
    return 'мероприятий'
  }
  if (last === 1) {
    return 'мероприятие'
  }
  if (last >= 2 && last <= 4) {
    return 'мероприятия'
  }
  return 'мероприятий'
}

export function getCategoryClass(category) {
  if (category === 'Учёба') return 'badge study'
  if (category === 'Досуг') return 'badge fun'
  if (category === 'Спорт') return 'badge sport'
  return 'badge'
}
