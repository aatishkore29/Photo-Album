import styles from "./carousel.module.css";

export const Carousel = ({ title, url, onNext, onPrev, onCancel }) => {
  return (
    <div className={styles.carousel}>
      <div className={styles.overlay} onClick={onCancel}></div>
      <div className={styles.carouselContent}>
        <button className={styles.close} onClick={onCancel}>
          <img src="/assets/cancel.png" alt="close" />
        </button>
        <button className={styles.prev} onClick={onPrev}>
          <img src="/assets/prev.png" alt="previous" />
        </button>
        <img
          src={url}
          alt={title}
          className={styles.carouselImage}
          onError={({ currentTarget }) => {
            currentTarget.src = "/assets/warning.png";
          }}
        />
        <button className={styles.next} onClick={onNext}>
          <img src="/assets/next.png" alt="next" />
        </button>
      </div>
    </div>
  );
};
