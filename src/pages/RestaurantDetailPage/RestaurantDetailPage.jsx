import { useParams, Link } from "react-router-dom";
import { restaurants } from "../../data/restaurants";
import DetailHeader from "../../components/detail/DetailHeader";
import InfoTable from "../../components/detail/InfoTable/InfoTable";
import styles from "./RestaurantDetailPage.module.scss";
import MenuList from "../../components/detail/MenuList/MenuList";
import Gallery from "../../components/detail/Gallery/Gallery";
import MapEmbed from "../../components/detail/MapEmbed/MapEmbed";

function RestaurantDetailPage() {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === Number(id));

  if (!restaurant) {
    return (
      <main>
        <h1>お店が見つかりません</h1>
        <Link to="/">一覧に戻る</Link>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <Link to="/" className={styles.back}>
        ← 一覧に戻る
      </Link>

      <section className={styles.top}>
        <div className={styles.headerArea}>
          <DetailHeader restaurant={restaurant} />
        </div>
        <div className={styles.infoArea}>
          <InfoTable restaurant={restaurant} />
        </div>
      </section>
      <MenuList menu={restaurant.menu} />
      <Gallery images={restaurant.gallery} name={restaurant.name} />
      <MapEmbed mapUrl={restaurant.mapUrl} name={restaurant.name} />
    </main>
  );
}

export default RestaurantDetailPage;
