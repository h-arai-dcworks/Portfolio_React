import styles from "./RouletteModal.module.scss";
import { useState } from "react";
import { Link } from "react-router-dom";

function RouletteModal({ restaurants, onClose }) {
  const [result, setResult] = useState(null);
  const [rotation, setRotation] = useState(0);

  const spin = () => {
    const newRotation = rotation + 1800 + Math.random() * 360;
    setRotation(newRotation);
    setResult(null); // ← 足す：前の結果を消す

    const angle = (360 - (newRotation % 360)) % 360;
    const index = Math.floor(angle / segment);

    setTimeout(() => {
      // ← 足す：4秒待ってから
      setResult(restaurants[index]); //    結果を入れる
    }, 4000); // ← 足す：4000ミリ秒 = 4秒
  };

  // 扇1つぶんの角度
  const segment = 360 / restaurants.length;

  // 扇ごとの「色 開始角度 終了角度」
  const parts = restaurants.map((r, i) => {
    const color = i % 2 === 0 ? "#c8321e" : "#223044";
    return `${color} ${i * segment}deg ${(i + 1) * segment}deg`;
  });

  // 円盤の色分け
  const joined = parts.join(", ");
  const background = `conic-gradient(${joined})`;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <p>{restaurants.length} 件のお店から選びます</p>

        {/* 円盤と針をまとめて包む箱（回らない） */}
        <div className={styles.wheelWrap}>
          {/* 針（回らない） */}
          <div className={styles.pointer}></div>

          {/* 円盤（回る） */}
          <div
            className={styles.wheel}
            style={{
              background: background,
              transform: `rotate(${rotation}deg)`,
            }}
          >
            {restaurants.map((r, i) => (
              <span
                key={r.id}
                className={styles.label}
                style={{
                  transform: `rotate(${i * segment + segment / 2 - 90}deg)`,
                }}
              >
                {r.name}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.actions}>
          <button type="button" onClick={spin} className={styles.spinButton}>
            回す
          </button>
          {result && (
            <>
              <p className={styles.result}>{result.name}</p>
              <Link to={`/restaurants/${result.id}`} className={styles.link}>
                このお店の詳しい情報を見る
              </Link>
            </>
          )}
          <button type="button" onClick={onClose} className={styles.spinButton}>
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}

export default RouletteModal;
