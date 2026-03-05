import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { collection, getDocs, query, where } from "firebase/firestore"
import { db } from "../../firebase/config"
import { mockProducts } from "../../data/mockProducts"
import ItemList from "../ItemList/ItemList"
import Loader from "../Loader/Loader"
import styles from "./ItemListContainer.module.css"

const CATEGORY_LABELS = {
  remeras: "Remeras",
  pantalones: "Pantalones",
  accesorios: "Accesorios",
}

const ItemListContainer = ({ title }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { categoryId } = useParams()

  useEffect(() => {
    setLoading(true)
    setError(null)

    const productsRef = collection(db, "products")
    const q = categoryId
      ? query(productsRef, where("category", "==", categoryId))
      : productsRef

    getDocs(q)
      .then((snapshot) => {
        if (snapshot.empty) {
          // Fallback a datos locales si Firestore está vacío o no configurado
          const filtered = categoryId
            ? mockProducts.filter((p) => p.category === categoryId)
            : mockProducts
          setProducts(filtered)
        } else {
          const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
          setProducts(data)
        }
      })
      .catch(() => {
        // Fallback silencioso a datos locales
        const filtered = categoryId
          ? mockProducts.filter((p) => p.category === categoryId)
          : mockProducts
        setProducts(filtered)
      })
      .finally(() => setLoading(false))
  }, [categoryId])

  const pageTitle = title || CATEGORY_LABELS[categoryId] || "Catálogo"

  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* Cabecera de sección */}
        <div className={styles.header}>
          <h1 className={styles.title}>{pageTitle}</h1>
          {!loading && (
            <span className={styles.count}>
              {products.length} {products.length === 1 ? "pieza" : "piezas"}
            </span>
          )}
        </div>

        {/* Contenido condicional */}
        {loading ? (
          <Loader message="Cargando colección..." />
        ) : error ? (
          <p className={styles.error}>{error}</p>
        ) : products.length === 0 ? (
          <p className={styles.empty}>No hay productos en esta categoría.</p>
        ) : (
          <ItemList products={products} />
        )}

      </div>
    </section>
  )
}

export default ItemListContainer
