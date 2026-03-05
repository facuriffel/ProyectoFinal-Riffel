import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext"
import CartItem from "../CartItem/CartItem"
import styles from "./Cart.module.css"

const Cart = () => {
  const { cartItems, clearCart, totalQuantity, totalPrice } = useCart()

  const formatPrice = (value) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(value)

  // Carrito vacío
  if (cartItems.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyIcon}>◯</p>
        <h2 className={styles.emptyTitle}>Tu carrito está vacío</h2>
        <p className={styles.emptyText}>
          Explorá nuestra colección y encontrá tus favoritos.
        </p>
        <Link to="/" className={styles.shopBtn}>
          Ver colección
        </Link>
      </div>
    )
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>

        <div className={styles.header}>
          <h1 className={styles.title}>Mi carrito</h1>
          <span className={styles.count}>
            {totalQuantity} {totalQuantity === 1 ? "pieza" : "piezas"}
          </span>
        </div>

        <div className={styles.layout}>

          {/* Lista de productos */}
          <div className={styles.items}>
            <ul>
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>

            <button className={styles.clearBtn} onClick={clearCart}>
              Vaciar carrito
            </button>
          </div>

          {/* Resumen */}
          <aside className={styles.summary}>
            <h2 className={styles.summaryTitle}>Resumen</h2>

            <div className={styles.summaryRow}>
              <span>Subtotal ({totalQuantity} piezas)</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Envío</span>
              <span className={styles.freeShipping}>Gratis</span>
            </div>

            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>

            <Link to="/checkout" className={styles.checkoutBtn}>
              Finalizar compra
            </Link>

            <Link to="/" className={styles.continueBtn}>
              ← Seguir comprando
            </Link>
          </aside>

        </div>
      </div>
    </section>
  )
}

export default Cart
