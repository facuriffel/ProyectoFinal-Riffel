import { Link } from "react-router-dom"
import styles from "./Item.module.css"

const Item = ({ product }) => {
  const { id, name, price, image, stock } = product

  const formatPrice = (value) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(value)

  return (
    <li className={styles.card}>
      <Link to={`/item/${id}`} className={styles.imageWrapper}>
        <img
          src={image}
          alt={name}
          className={styles.image}
          loading="lazy"
        />
        {stock === 0 && (
          <span className={styles.soldOut}>Sin stock</span>
        )}
        {stock > 0 && stock <= 3 && (
          <span className={styles.lastUnits}>Últimas unidades</span>
        )}
      </Link>

      <div className={styles.info}>
        <h3 className={styles.name}>
          <Link to={`/item/${id}`}>{name}</Link>
        </h3>
        <p className={styles.price}>{formatPrice(price)}</p>
      </div>
    </li>
  )
}

export default Item
