import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="not-found">
      <span className="not-found-code">404</span>
      <h1>Страница не найдена</h1>
      <p>Такой страницы нет. Возможно, в адресе опечатка.</p>
      <Link to="/" className="btn btn-primary">
        На главную
      </Link>
    </div>
  )
}

export default NotFound
