import styles from "./SearchBox.module.scss";

function SearchBox({ keyword, onChange }) {
  return (
    <div className={styles.searchBox}>
      <label htmlFor="keyword" className={styles.label}>
        キーワード
      </label>
      <input
        id="keyword"
        type="text"
        className={styles.input}
        placeholder="店名で探す"
        value={keyword}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
export default SearchBox;
