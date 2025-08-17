import styles from './WeatherWidget.module.css'

const WeatherWidget = () => {
  return (
    <div className={styles.weatherWidget}>
      <div className={styles.temperature}>26°C</div>
      <div className={styles.date}>1st May 23</div>
      <div className={styles.location}>
        <span className={styles.locationIcon}>📍</span>
        Ghatkesar, India
      </div>
      <div className={styles.weatherIcon}>🌤️</div>
    </div>
  )
}

export default WeatherWidget
