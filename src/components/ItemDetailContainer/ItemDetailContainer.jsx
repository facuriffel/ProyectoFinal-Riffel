import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { doc, getDoc } from "firebase/firestore"
import { db } from "../../firebase/config"
import { mockProducts } from "../../data/mockProducts"
import ItemDetail from "../ItemDetail/ItemDetail"
import Loader from "../Loader/Loader"
import styles from "./ItemDetailContainer.module.css"

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const { itemId } = useParams()

  useEffect(() => {
    setLoading(true)

    getDoc(doc(db, "products", itemId))
      .then((snapshot) => {
        if (snapshot.exists()) {
          setProduct({ id: snapshot.id, ...snapshot.data() })
        } else {
          // Fallback a datos locales
          const local = mockProducts.find((p) => p.id === itemId)
          setProduct(local || null)
        }
      })
      .catch(() => {
        const local = mockProducts.find((p) => p.id === itemId)
        setProduct(local || null)
      })
      .finally(() => setLoading(false))
  }, [itemId])

  return (
    <div className={styles.container}>
      {loading ? (
        <Loader message="Cargando producto..." />
      ) : !product ? (
        <p className={styles.notFound}>Producto no encontrado.</p>
      ) : (
        <ItemDetail product={product} />
      )}
    </div>
  )
}

export default ItemDetailContainer
