import styles from './Legend.module.css'

export default function Legend() {
  return (
    <div className={styles.box}>
      <div className={styles.item}>
        <span className={styles.dotHome} />
        <span className={styles.label}>常居城市</span>
      </div>
      <div className={styles.item}>
        <span className={styles.dotCity} />
        <span className={styles.label}>旅行城市（国内）</span>
      </div>
      <div className={styles.item}>
        <span className={styles.dotJapan} />
        <span className={styles.label}>旅行城市（日本）</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.item}>
        <span className={styles.lineDomestic} />
        <span className={styles.label}>国内轨迹</span>
      </div>
      <div className={styles.item}>
        <span className={styles.lineInternational} />
        <span className={styles.label}>国际轨迹</span>
      </div>
      <div className={styles.item}>
        <span className={styles.lineJapan} />
        <span className={styles.label}>日本国内轨迹</span>
      </div>
    </div>
  )
}
