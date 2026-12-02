import { useState } from "react";
import styles from "./Gallery.module.scss";

function Gallery({ images, name }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (images.length === 0) {
    return null;
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>ギャラリー</h2>
      <img
        className={styles.main}
        src={images[selectedIndex]}
        alt={`${name}の写真${selectedIndex + 1}`}
      />
      {images.length > 1 && (
        <div className={styles.thumbs}>
          {images.map((src, index) => (
            <button
              key={src + index}
              type="button"
              className={
                index === selectedIndex
                  ? `${styles.thumbButton} ${styles.active}`
                  : styles.thumbButton
              }
              onClick={() => setSelectedIndex(index)}
            >
              <img
                className={styles.thumb}
                src={src}
                alt={`${name}の写真${index + 1}`}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default Gallery;
