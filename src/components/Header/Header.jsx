import { Link } from "react-router-dom";
import styles from "./Header.module.scss";

function Header() {
  return (
    <header className={styles.header}>
      {" "}
      {/* ← 足す */}
      <div className={styles.inner}>
        {" "}
        {/* ← 足す */}
        <Link to="/" className={styles.logo}>
          {" "}
          {/* ← 足す */}
          元町・中華街 ごはん帖
        </Link>
        <nav className={styles.nav}>
          {" "}
          {/* ← 足す */}
          <a href="/#list" className={styles.navLink}>
            お店一覧
          </a>{" "}
          {/* ← 足す */}
          <a href="#/roulette" className={styles.navLink}>
            ルーレット
          </a>{" "}
          {/* ← 足す */}
        </nav>
      </div>
    </header>
  );
}

export default Header;
