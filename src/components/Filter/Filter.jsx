import styles from "./Filter.module.scss";
import { Link } from "react-router-dom";

const filters_group = [
  { key: "area", label: "エリア", options: ["すべて", "中華街", "元町"] },
  {
    key: "genre",
    label: "ジャンル",
    options: [
      "すべて",
      "中華",
      "カフェ",
      "洋食",
      "定食",
      "カレー",
      "和食",
      "スイーツ",
    ],
  },
  {
    key: "crowd",
    label: "混み具合",
    options: ["すべて", "空いている", "ふつう", "混んでいる"],
  },
  {
    key: "rating",
    label: "人気度",
    options: ["指定なし", "★3以上", "★4以上", "★5のみ"],
  },
];

function Filter({ filters, onChange }) {
  return (
    <div className={styles.filter}>
      {filters_group.map((group) => (
        <div key={group.key} className={styles.row}>
          <p className={styles.label}>{group.label}</p>
          <div className={styles.options}>
            {group.options.map((option) => (
              <button
                key={option}
                type="button"
                className={
                  filters[group.key] === option ? styles.active : styles.button
                }
                onClick={() => onChange(group.key, option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Filter;
