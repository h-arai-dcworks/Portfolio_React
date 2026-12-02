import styles from "./RestaurantCard.module.scss";
import { Link } from "react-router-dom";


function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurants/${restaurant.id}`} className={styles.link}>
      <article className={styles.card}>
        <img
          className={styles.image}
          src={restaurant.image}
          alt={`${restaurant.name}の写真`}
        />
        <div className={styles.body}>
          <h3 className={styles.name}>{restaurant.name}</h3>
          <p className={styles.meta}>
            {restaurant.area} / {restaurant.genre}
          </p>
          <p className={styles.meta}>
            値段 ¥{restaurant.price.toLocaleString()}〜
          </p>
          <p className={styles.meta}>徒歩{restaurant.walkMinutes}分</p>
          <p className={styles.comment}>{restaurant.comment}</p>
        </div>
      </article>
    </Link>
  );
}

export default RestaurantCard;
