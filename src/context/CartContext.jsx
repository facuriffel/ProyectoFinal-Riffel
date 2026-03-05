import { createContext, useContext, useState } from "react"

const CartContext = createContext()

// Hook personalizado para acceder al contexto
export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider")
  return context
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])

  // ── Agregar ítem al carrito ──────────────────────────────────
  const addItem = (item, quantity) => {
    if (isInCart(item.id)) {
      // Si ya existe, actualiza la cantidad
      setCartItems((prev) =>
        prev.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        )
      )
    } else {
      setCartItems((prev) => [...prev, { ...item, quantity }])
    }
  }

  // ── Eliminar un ítem por id ──────────────────────────────────
  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  // ── Vaciar carrito completo ──────────────────────────────────
  const clearCart = () => setCartItems([])

  // ── Verificar si un producto ya está en el carrito ───────────
  const isInCart = (id) => cartItems.some((item) => item.id === id)

  // ── Total de unidades ────────────────────────────────────────
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0)

  // ── Total en pesos ───────────────────────────────────────────
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem,
        clearCart,
        isInCart,
        totalQuantity,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
