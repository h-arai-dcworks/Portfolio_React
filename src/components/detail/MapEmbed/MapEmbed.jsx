import styles from "./MapEmbed.module.scss";

function MapEmbed({ mapUrl, name }) {
  if (!mapUrl) {
    return null;
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>地図</h2>
      <div className={styles.mapWrap}>
        <iframe
          className={styles.map}
          src={mapUrl}
          title={`${name}の地図`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}

export default MapEmbed;
