# MAISON — E-commerce de Moda Editorial

> Proyecto Final — Curso React · CoderHouse

Una Single Page Application de e-commerce de ropa y accesorios, desarrollada con React + Vite y Firebase/Firestore como base de datos.

---

## 🚀 Tecnologías

| Tecnología | Uso |
|---|---|
| React 18 | Librería de UI principal |
| React Router v6 | Navegación SPA |
| Firebase / Firestore | Base de datos en la nube |
| CSS Modules | Estilos por componente |
| Vite | Bundler y servidor de desarrollo |

---

## 📁 Estructura de carpetas

```
src/
├── components/
│   ├── NavBar/            # Barra de navegación fija
│   ├── CartWidget/        # Ícono del carrito con contador
│   ├── ItemListContainer/ # Contenedor: obtiene productos de Firestore
│   ├── ItemList/          # Presentacional: renderiza la grilla
│   ├── Item/              # Card individual de producto
│   ├── ItemDetailContainer/ # Contenedor: obtiene un producto
│   ├── ItemDetail/        # Presentacional: vista de detalle
│   ├── ItemCount/         # Selector de cantidad
│   ├── Cart/              # Vista del carrito
│   ├── CartItem/          # Fila individual del carrito
│   ├── CheckoutForm/      # Formulario + confirmación de compra
│   └── Loader/            # Spinner de carga
├── context/
│   └── CartContext.jsx    # Estado global del carrito (Context API)
├── firebase/
│   ├── config.js          # Inicialización de Firebase
│   └── seedProducts.js    # Script para poblar Firestore
├── data/
│   └── mockProducts.js    # Datos de productos (fallback local)
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/tuusuario/ProyectoFinalApellido.git
cd ProyectoFinalApellido
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Firebase

**Paso 1:** Crear un proyecto en [Firebase Console](https://console.firebase.google.com/)

**Paso 2:** Ir a *Project Settings → General → Your apps* y crear una app Web. Copiar las credenciales.

**Paso 3:** En Firestore Database, crear la base de datos en modo de producción o prueba.

**Paso 4:** Copiar el archivo de ejemplo y completar con tus credenciales:

```bash
cp .env.example .env
```

Editar `.env`:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto_id
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

### 4. Poblar Firestore con productos

Agregar **temporalmente** en `src/main.jsx`:

```jsx
import { seedProducts } from './firebase/seedProducts'
seedProducts() // ← ejecutar una sola vez
```

Correr el servidor (`npm run dev`), revisar la consola del navegador para confirmar `✅ 12 productos cargados`. Luego **eliminar** esas dos líneas.

### 5. Reglas de Firestore

En Firebase Console → Firestore → Rules, configurar:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{document} {
      allow read: if true;
      allow write: if false;
    }
    match /orders/{document} {
      allow read, write: if true;
    }
  }
}
```

### 6. Ejecutar en desarrollo

```bash
npm run dev
```

---

## 🛍️ Funcionalidades

- **Catálogo** con filtrado por categoría (Remeras / Pantalones / Accesorios)
- **Detalle de producto** con selector de cantidad y validación de stock
- **Carrito** con subtotales, totales y persistencia por sesión (Context API)
- **Checkout** con validación de formulario y generación de orden en Firestore
- **Confirmación** con ID de orden al finalizar la compra
- **Renderizado condicional**: loaders, "sin stock", "carrito vacío"
- **Fallback a datos locales** si Firebase no está configurado

---

## 📦 Build para producción

```bash
npm run build
```

El output estará en `/dist`. Se puede deployar en [Vercel](https://vercel.com) o [Netlify](https://netlify.com) directamente desde el repositorio de GitHub.

> **Nota Vercel/Netlify:** recordar agregar las variables de entorno (`VITE_FIREBASE_*`) en el panel de configuración del servicio de deploy.

---

## 👤 Autor

Proyecto desarrollado para el curso de React de CoderHouse.
