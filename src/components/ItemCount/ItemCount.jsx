import { useState } from "react"
import styles from "./ItemCount.module.css"

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [quantity, setQuantity] = useState(initial)

  const decrement = () => setQuantity((q) => Math.max(1, q - 1))
  const increment = () => setQuantity((q) => Math.min(stock, q + 1))

  return (
    <div className={styles.wrapper}>
      {/* Selector de cantidad */}
      <div className={styles.counter}>
        <button
          className={styles.btn}
          onClick={decrement}
          disabled={quantity <= 1}
          aria-label="Disminuir cantidad"
        >
          −
        </button>
        <span className={styles.qty}>{quantity}</span>
        <button
          className={styles.btn}
          onClick={increment}
          disabled={quantity >= stock}
          aria-label="Aumentar cantidad"
        >
          +
        </button>
      </div>

      {/* Botón agregar */}
      <button
        className={styles.addBtn}
        onClick={() => onAdd(quantity)}
      >
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount
