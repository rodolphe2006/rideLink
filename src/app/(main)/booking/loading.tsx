import styles from "./loading.module.css";

function BookingLoading() {
  return (
    <main className={styles.page} aria-busy="true" aria-label="Loading trips">
      <section className={styles.header} aria-hidden="true">
        <div className={styles.line} />
        <div className={styles.title} />
        <div className={styles.description} />
      </section>
      <section className={styles.grid} aria-hidden="true">
        {Array.from({ length: 3 }, (_, index) => (
          <article className={styles.card} key={index}>
            <div className={styles.image} />
            <div className={styles.content}>
              <div className={styles.route} />
              <div className={styles.destination} />
              <div className={styles.details} />
              <div className={styles.fare} />
            </div>
          </article>
        ))}
      </section>
      <p className={styles.message} role="status">
        Loading available trips…
      </p>
    </main>
  );
}

export default BookingLoading;
