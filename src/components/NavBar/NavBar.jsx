import { NavLink } from "react-router-dom"
import CartWidget from "../CartWidget/CartWidget"
import styles from "./NavBar.module.css"

const NavBar = () => {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>

        {/* Navegación izquierda */}
        <nav className={styles.navLeft}>
          <NavLink
            to="/categoria/remeras"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Remeras
          </NavLink>
          <NavLink
            to="/categoria/pantalones"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Pantalones
          </NavLink>
          <NavLink
            to="/categoria/accesorios"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Accesorios
          </NavLink>
        </nav>

        {/* Logo central */}
        <NavLink to="/" className={styles.logo}>
          MAISON
        </NavLink>

        {/* Carrito derecha */}
        <div className={styles.navRight}>
          <CartWidget />
        </div>

      </div>
    </header>
  )
}

export default NavBar
