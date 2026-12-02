import MenuItem from "../MenuItem/MenuItem";
import styles from "./MenuList.module.scss";

function MenuList({ menu }) {
  if (menu.length === 0) {
    return null;
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>食べたメニュー</h2>
      <ul className={styles.list}>
        {menu.map((item) => (
          <MenuItem key={item.name} item={item} />
        ))}
      </ul>
    </section>
  );
}

export default MenuList;
