import Item from "../Item/Item"
import styles from "./ItemList.module.css"

const ItemList = ({ products }) => {
  return (
    <ul className={styles.grid}>
      {products.map((product) => (
        <Item key={product.id} product={product} />
      ))}
    </ul>
  )
}

export default ItemList
