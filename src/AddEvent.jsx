import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CATEGORIES } from './eventUtils'

function AddEvent({ addEvent }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    category: '',
    description: '',
  })
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target

    const newForm = { ...form }
    newForm[name] = value
    setForm(newForm)

    const newErrors = { ...errors }
    newErrors[name] = ''
    setErrors(newErrors)

    setSaveError('')
  }

  function handleSubmit(e) {
    e.preventDefault()

    const values = {
      title: form.title.trim(),
      date: form.date,
      time: form.time,
      location: form.location.trim(),
      category: form.category,
      description: form.description.trim(),
    }

    const found = {}
    if (!values.title) found.title = 'Укажите название'
    if (!values.date) found.date = 'Выберите дату'
    if (!values.time) found.time = 'Укажите время'
    if (!values.location) found.location = 'Укажите место проведения'
    if (!values.category) found.category = 'Выберите категорию'
    if (!values.description) found.description = 'Добавьте описание'

    if (Object.keys(found).length > 0) {
      setErrors(found)
      return
    }

    const id = addEvent(values)
    if (id === null) {
      setSaveError('Не удалось сохранить мероприятие. Проверьте настройки браузера.')
      return
    }

    navigate('/events/' + id)
  }

  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">Новое мероприятие</h1>
      </div>

      <div className="form-card">
        <p className="form-note">Все поля обязательны. Мероприятие сразу появится в общей афише.</p>

        <form className="event-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="title">Название</label>
            <input
              id="title"
              name="title"
              className={errors.title ? 'input error' : 'input'}
              placeholder="Например, встреча книжного клуба"
              value={form.title}
              onChange={handleChange}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="date">Дата</label>
              <input
                id="date"
                type="date"
                name="date"
                className={errors.date ? 'input error' : 'input'}
                value={form.date}
                onChange={handleChange}
              />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>

            <div className="field">
              <label htmlFor="time">Время</label>
              <input
                id="time"
                type="time"
                name="time"
                className={errors.time ? 'input error' : 'input'}
                value={form.time}
                onChange={handleChange}
              />
              {errors.time && <span className="field-error">{errors.time}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="location">Место проведения</label>
              <input
                id="location"
                name="location"
                className={errors.location ? 'input error' : 'input'}
                placeholder="Корпус, аудитория"
                value={form.location}
                onChange={handleChange}
              />
              {errors.location && <span className="field-error">{errors.location}</span>}
            </div>

            <div className="field">
              <label htmlFor="category">Категория</label>
              <select
                id="category"
                name="category"
                className={errors.category ? 'input error' : 'input'}
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Выберите категорию</option>
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.category && <span className="field-error">{errors.category}</span>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="description">Описание</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              className={errors.description ? 'input error' : 'input'}
              placeholder="Расскажите, что будет происходить"
              value={form.description}
              onChange={handleChange}
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          {saveError && <p className="form-error">{saveError}</p>}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Добавить в афишу
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddEvent
