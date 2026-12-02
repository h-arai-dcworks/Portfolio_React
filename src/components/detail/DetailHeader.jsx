import styles from "./DetailHeader.module.scss";

function DetailHeader({ restaurant }) {
  return (
    <div className={styles.header}>
      <div className={styles.tags}>
        <span className={styles.areaTag}>{restaurant.area}</span>
        <span className={styles.genreTag}>{restaurant.genre}</span>
      </div>
      <h1 className={styles.name}>{restaurant.name}</h1>
      <p className={styles.description}>{restaurant.description}</p>
    </div>
  );
}

export default DetailHeader;
