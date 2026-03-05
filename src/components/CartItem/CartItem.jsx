import { useCart } from "../../context/CartContext"
import styles from "./CartItem.module.css"

const CartItem = ({ item }) => {
  const { removeItem } = useCart()
  const { id, name, price, image, quantity } = item

  const formatPrice = (value) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(value)

  return (
    <li className={styles.item}>
      <img src={image} alt={name} className={styles.image} />

      <div className={styles.details}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.qty}>Cantidad: {quantity}</p>
      </div>

      <div className={styles.right}>
        <p className={styles.subtotal}>{formatPrice(price * quantity)}</p>
        <button
          className={styles.removeBtn}
          onClick={() => removeItem(id)}
          aria-label={`Eliminar ${name} del carrito`}
        >
          Eliminar
        </button>
      </div>
    </li>
  )
}

export default CartItem
