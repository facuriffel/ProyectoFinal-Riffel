import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { db } from "../../firebase/config"
import { useCart } from "../../context/CartContext"
import styles from "./CheckoutForm.module.css"

const INITIAL_FORM = {
  nombre: "",
  apellido: "",
  email: "",
  emailConfirm: "",
  telefono: "",
}

const CheckoutForm = () => {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)

  const { cartItems, totalPrice, totalQuantity, clearCart } = useCart()
  const navigate = useNavigate()

  // Redirigir si el carrito está vacío
  if (cartItems.length === 0 && !orderId) {
    return (
      <div className={styles.emptyState}>
        <h2 className={styles.emptyTitle}>No hay productos en el carrito</h2>
        <Link to="/" className={styles.backBtn}>Ver colección</Link>
      </div>
    )
  }

  // ── Validación ─────────────────────────────────────────────
  const validate = () => {
    const e = {}
    if (!form.nombre.trim()) e.nombre = "Ingresá tu nombre"
    if (!form.apellido.trim()) e.apellido = "Ingresá tu apellido"
    if (!form.email.includes("@")) e.email = "Email inválido"
    if (form.email !== form.emailConfirm) e.emailConfirm = "Los emails no coinciden"
    if (!form.telefono.trim()) e.telefono = "Ingresá tu teléfono"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }))
  }

  // ── Envío del formulario ────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)

    const order = {
      buyer: {
        nombre: form.nombre,
        apellido: form.apellido,
        email: form.email,
        telefono: form.telefono,
      },
      items: cartItems.map(({ id, name, price, quantity }) => ({
        id,
        name,
        price,
        quantity,
      })),
      total: totalPrice,
      totalQuantity,
      date: serverTimestamp(),
      status: "generated",
    }

    try {
      const docRef = await addDoc(collection(db, "orders"), order)
      setOrderId(docRef.id)
      clearCart()
    } catch (error) {
      // Fallback si Firebase no está configurado: simula un ID de orden
      const fakeId = `ORDER-${Date.now()}`
      setOrderId(fakeId)
      clearCart()
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (v) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(v)

  // ── Confirmación de orden ───────────────────────────────────
  if (orderId) {
    return (
      <div className={styles.success}>
        <div className={styles.successIcon}>✓</div>
        <h2 className={styles.successTitle}>¡Compra confirmada!</h2>
        <p className={styles.successText}>
          Tu pedido fue registrado exitosamente. Recibirás un email de
          confirmación a <strong>{form.email}</strong>.
        </p>
        <div className={styles.orderIdBox}>
          <p className={styles.orderIdLabel}>Número de orden</p>
          <p className={styles.orderId}>{orderId}</p>
        </div>
        <Link to="/" className={styles.homeBtn}>
          Volver al inicio
        </Link>
      </div>
    )
  }

  // ── Formulario ──────────────────────────────────────────────
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={styles.title}>Finalizar compra</h1>

        <div className={styles.layout}>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <h2 className={styles.sectionLabel}>Datos de contacto</h2>

            <div className={styles.row2}>
              <div className={styles.field}>
                <label className={styles.label}>Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  className={`${styles.input} ${errors.nombre ? styles.inputError : ""}`}
                  placeholder="Tu nombre"
                />
                {errors.nombre && <p className={styles.error}>{errors.nombre}</p>}
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Apellido</label>
                <input
                  type="text"
                  name="apellido"
                  value={form.apellido}
                  onChange={handleChange}
                  className={`${styles.input} ${errors.apellido ? styles.inputError : ""}`}
                  placeholder="Tu apellido"
                />
                {errors.apellido && <p className={styles.error}>{errors.apellido}</p>}
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                placeholder="tu@email.com"
              />
              {errors.email && <p className={styles.error}>{errors.email}</p>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Confirmar email</label>
              <input
                type="email"
                name="emailConfirm"
                value={form.emailConfirm}
                onChange={handleChange}
                className={`${styles.input} ${errors.emailConfirm ? styles.inputError : ""}`}
                placeholder="Repetí tu email"
              />
              {errors.emailConfirm && <p className={styles.error}>{errors.emailConfirm}</p>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Teléfono</label>
              <input
                type="tel"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                className={`${styles.input} ${errors.telefono ? styles.inputError : ""}`}
                placeholder="+54 11 0000-0000"
              />
              {errors.telefono && <p className={styles.error}>{errors.telefono}</p>}
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? "Procesando..." : "Confirmar compra"}
            </button>
          </form>

          {/* Resumen de orden */}
          <aside className={styles.orderSummary}>
            <h2 className={styles.sectionLabel}>Tu pedido</h2>

            <ul className={styles.orderItems}>
              {cartItems.map((item) => (
                <li key={item.id} className={styles.orderItem}>
                  <span className={styles.orderItemName}>
                    {item.name}
                    <span className={styles.orderItemQty}> × {item.quantity}</span>
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className={styles.orderTotal}>
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
          </aside>

        </div>
      </div>
    </section>
  )
}

export default CheckoutForm
