/**
 * SCRIPT DE INICIALIZACIÓN DE FIRESTORE
 * ────────────────────────────────────────
 * Ejecutá este archivo UNA SOLA VEZ para cargar los productos en Firestore.
 *
 * Cómo usarlo:
 *  1. Asegurate de tener configurado tu .env con las credenciales de Firebase
 *  2. Desde la consola del navegador o agregando temporalmente este import
 *     en main.jsx, ejecutá la función seedProducts()
 *
 * IMPORTANTE: Borrar el import de main.jsx luego de ejecutarlo.
 */

import { collection, addDoc, getDocs, deleteDoc } from "firebase/firestore"
import { db } from "./config"
import { mockProducts } from "../data/mockProducts"

export const seedProducts = async () => {
  try {
    const productsRef = collection(db, "products")

    // Opcional: limpia la colección antes de insertar
    const existing = await getDocs(productsRef)
    const deletePromises = existing.docs.map((doc) => deleteDoc(doc.ref))
    await Promise.all(deletePromises)

    // Inserta cada producto
    const addPromises = mockProducts.map((product) => addDoc(productsRef, product))
    await Promise.all(addPromises)

    console.log(`✅ ${mockProducts.length} productos cargados correctamente en Firestore`)
  } catch (error) {
    console.error("❌ Error al cargar productos:", error)
  }
}
