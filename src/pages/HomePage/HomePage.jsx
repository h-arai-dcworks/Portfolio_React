import { useState } from "react";
import Filter from "../../components/Filter/Filter";
import styles from "./HomePage.module.scss";
import { restaurants } from "../../data/restaurants";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import Container from "../../components/Container/Container";
import RouletteModal from "../../components/Roulette/RouletteModal";
import SearchBox from "../../components/SearchBox/SearchBox";

const MIN_RATING = { 指定なし: 0, "★3以上": 3, "★4以上": 4, "★5のみ": 5 };

function HomePage() {
  const [filters, setFilters] = useState({
    keyword: "",
    area: "すべて",
    genre: "すべて",
    crowd: "すべて",
    rating: "指定なし",
  });

  const [pickedName, setPickedName] = useState("");
  const handleChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const filtered = restaurants.filter((r) => {
    const searchText = [
      r.name,
      r.area,
      r.genre,
      r.comment,
      r.description,
      ...r.menu.map((m) => m.name),
    ].join(" ");

    if (filters.keyword && !searchText.includes(filters.keyword)) return false;
    if (filters.area !== "すべて" && r.area !== filters.area) return false;
    if (filters.genre !== "すべて" && r.genre !== filters.genre) return false;
    if (filters.crowd !== "すべて" && r.crowd !== filters.crowd) return false;
    return r.rating >= MIN_RATING[filters.rating];
  });

  const [isRouletteOpen, setIsRouletteOpen] = useState(false);

  return (
    <>
      <Container>
        <section className={styles.hero}>
          <div className={styles.intro}>
            <h1 className={styles.title}>元町・中華街レストランガイド</h1>
          </div>
          <div className={styles.roulette} id="roulette">
            <div className={styles.title}>レストラン探しルーレット</div>
            <div className={styles.display}>
              <p className={styles.text}>
                下の店舗一覧から、行き先を決めます。
              </p>
              <p className={styles.text}>{pickedName}</p>
            </div>
            <button
              type="button"
              className={styles.button}
              onClick={() => setIsRouletteOpen(true)}
            >
              ルーレットを回す
            </button>
          </div>
        </section>
        <SearchBox
          keyword={filters.keyword}
          onChange={(value) => handleChange("keyword", value)}
        />
        <Filter filters={filters} onChange={handleChange} />
        <div className={styles.listHeader} id="list">
          <div className={styles.subTitle}>店舗一覧</div>
          <p className={styles.count}>{filtered.length} 件を表示中</p>
        </div>
        {filtered.length === 0 ? (
          <p className={styles.empty}>条件に合うお店がありません。</p>
        ) : (
          <div className={styles.list}>
            {filtered.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </Container>
      {isRouletteOpen && (
        <RouletteModal
          restaurants={filtered.filter((r) => r.name)}
          onClose={() => setIsRouletteOpen(false)}
        />
      )}
    </>
  );
}

export default HomePage;
