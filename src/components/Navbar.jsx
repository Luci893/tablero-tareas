import { useContext } from "react";
import { Link, NavLink } from "react-router";
import { SessionContext } from "../context/sessionContext";
import { Avatar } from "./Avatar";

// Logo + nombre de la app. Se usa en la barra y en Ingreso/Registro
export const Marca = () => (
  <span className="marca">
    <span className="marca-logo" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="#fff">
        <rect x="1" y="1" width="6" height="14" rx="1.5" />
        <rect x="9" y="1" width="6" height="9" rx="1.5" />
      </svg>
    </span>
    Tablero
  </span>
)

const Navbar = () => {
  // TODO 1: sacar "user" y "logout" del contexto
  const { user, logout } = useContext(SessionContext)

  return (
    <header className="navbar">
      <Link to="/proyectos" style={{ textDecoration: "none" }}><Marca /></Link>

      <nav aria-label="Principal">
        {/* TODO 2: un NavLink a "/proyectos" con el texto "Mis proyectos" */}
        <NavLink to="/proyectos">Mis proyectos</NavLink>
      </nav>

      <div className="navbar-usuario">
        {/* TODO 3: el Avatar del usuario logueado */}
        <Avatar usuario={user} />
        <span className="ocultar-movil">{user.nombreCompleto}{/* TODO 4: el nombre del usuario */}</span>
        {/* TODO 5: botón "Salir" (className="btn btn-texto") que cierre la sesión */}
        <button className="btn btn-texto" onClick={logout}>Salir</button>
      </div>
    </header>
  );
}

export default Navbar