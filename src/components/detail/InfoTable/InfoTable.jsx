import RestaurantCard from "../../RestaurantCard/RestaurantCard";
import styles from "./InfoTable.module.scss";

function InfoTable({ restaurant }) {
  return (
    <dl className={styles.table}>
      <div className={styles.row}>
        <dt>人気度</dt>
        <dd>★ {restaurant.popularity}</dd>
      </div>
      <div className={styles.row}>
        <dt>混み具合</dt>
        <dd>{restaurant.crowd}</dd>
      </div>
      <div className={styles.row}>
        <dt>エリア</dt>
        <dd>{restaurant.area}</dd>
      </div>
    </dl>
  );
}
export default InfoTable;
