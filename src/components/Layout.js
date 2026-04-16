import { NavLink, Outlet } from "react-router-dom";

const navLinkClassName = ({ isActive }) =>
  `nav-link${isActive ? " nav-link-active" : ""}`;

export function Layout() {
  return (
    <div className="app-shell">
      <div className="hero-wrap">
        <header className="hero">
          <div className="hero-copy">
            <h1>Безопасность в жилых комплексах и кварталах</h1>
          </div>

          <nav className="top-nav">
            <NavLink to="/" className={navLinkClassName} end>
              Главная
            </NavLink>
            <NavLink to="/add" className={navLinkClassName}>
              Добавить инцидент
            </NavLink>
          </nav>
        </header>
      </div>

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}
