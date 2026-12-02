import styles from "./MenuItem.module.scss";

function MenuItem({ item }) {
  return (
    <li className={styles.item}>
      <img className={styles.image} src={item.image} alt={item.name} />
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3 className={styles.name}>{item.name}</h3>
          {item.recommended && <span className={styles.badge}>おすすめ</span>}
        </div>
        <p className={styles.comment}>{item.comment}</p>
        <p className={styles.price}>¥{item.price.toLocaleString()}</p>
      </div>
    </li>
  );
}

export default MenuItem;
