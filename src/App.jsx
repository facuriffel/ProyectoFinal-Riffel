import { BrowserRouter, Routes, Route } from "react-router-dom"
import { CartProvider } from "./context/CartContext"
import NavBar from "./components/NavBar/NavBar"
import ItemListContainer from "./components/ItemListContainer/ItemListContainer"
import ItemDetailContainer from "./components/ItemDetailContainer/ItemDetailContainer"
import Cart from "./components/Cart/Cart"
import CheckoutForm from "./components/CheckoutForm/CheckoutForm"
import styles from "./App.module.css"

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <NavBar />
        <main className={styles.main}>
          <Routes>
            {/* Catálogo completo */}
            <Route path="/" element={<ItemListContainer title="Colección" />} />

            {/* Filtro por categoría */}
            <Route
              path="/categoria/:categoryId"
              element={<ItemListContainer />}
            />

            {/* Detalle de producto */}
            <Route path="/item/:itemId" element={<ItemDetailContainer />} />

            {/* Carrito */}
            <Route path="/cart" element={<Cart />} />

            {/* Checkout */}
            <Route path="/checkout" element={<CheckoutForm />} />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className={styles.notFound}>
                  <h2>404 — Página no encontrada</h2>
                  <a href="/">Volver al inicio</a>
                </div>
              }
            />
          </Routes>
        </main>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
