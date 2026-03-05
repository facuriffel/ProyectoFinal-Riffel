import styles from "./Loader.module.css"

const Loader = ({ message = "Cargando..." }) => {
  return (
    <div className={styles.wrapper}>
      <span className={styles.spinner} aria-hidden="true" />
      <p className={styles.text}>{message}</p>
    </div>
  )
}

export default Loader
