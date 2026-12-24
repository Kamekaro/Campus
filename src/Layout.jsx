import { Link, NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="app">
      <header className="site-header">
        <div className="container">
          <Link to="/" className="logo">
            <span className="logo-mark">А</span>
            Афиша кампуса
          </Link>

          <nav className="nav">
            <NavLink to="/" end>
              Главная
            </NavLink>
            <NavLink to="/events">Афиша</NavLink>
            <NavLink to="/favorites">Избранное</NavLink>
            <NavLink to="/add">Добавить мероприятие</NavLink>
          </nav>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="site-footer">
        <div className="container">
          <span>Афиша кампуса</span>
        </div>
      </footer>
    </div>
  )
}

export default Layout
