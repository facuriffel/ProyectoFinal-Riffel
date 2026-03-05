import { useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext"
import ItemCount from "../ItemCount/ItemCount"
import styles from "./ItemDetail.module.css"

const CATEGORY_LABELS = {
  remeras: "Remeras",
  pantalones: "Pantalones",
  accesorios: "Accesorios",
}

const ItemDetail = ({ product }) => {
  const { id, name, price, description, image, stock, category } = product
  const { addItem, isInCart } = useCart()
  const [added, setAdded] = useState(false)

  const formatPrice = (value) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(value)

  const handleAdd = (quantity) => {
    addItem(product, quantity)
    setAdded(true)
  }

  const alreadyInCart = isInCart(id)

  return (
    <article className={styles.wrapper} key={id}>

      {/* Breadcrumb */}
      <nav className={styles.breadcrumb}>
        <Link to="/">Inicio</Link>
        <span>›</span>
        <Link to={`/categoria/${category}`}>
          {CATEGORY_LABELS[category] || category}
        </Link>
        <span>›</span>
        <span>{name}</span>
      </nav>

      <div className={styles.layout}>

        {/* Imagen */}
        <div className={styles.imageWrapper}>
          <img src={image} alt={name} className={styles.image} />
        </div>

        {/* Info */}
        <div className={styles.info}>
          <h1 className={styles.name}>{name}</h1>
          <p className={styles.price}>{formatPrice(price)}</p>

          <p className={styles.description}>{description}</p>

          {/* Stock */}
          <p className={styles.stock}>
            {stock === 0
              ? "Sin stock disponible"
              : stock <= 3
              ? `Últimas ${stock} unidades`
              : `Stock disponible: ${stock} unidades`}
          </p>

          {/* Selector o confirmación */}
          {stock === 0 ? (
            <p className={styles.outOfStock}>Este producto no tiene stock</p>
          ) : added || alreadyInCart ? (
            <div className={styles.addedMsg}>
              <p>✓ Producto en el carrito</p>
              <Link to="/cart" className={styles.goToCart}>
                Ver carrito
              </Link>
            </div>
          ) : (
            <ItemCount stock={stock} onAdd={handleAdd} />
          )}
        </div>

      </div>
    </article>
  )
}

export default ItemDetail
