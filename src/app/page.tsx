import Link from "next/link";
import styles from "./landing.module.css";

const corridors = [
  { cities: ["Kampala", "Goma"], countries: "Uganda · DR Congo", number: "01" },
  { cities: ["Kampala", "Nairobi"], countries: "Uganda · Kenya", number: "02" },
  { cities: ["Kampala", "Kigali"], countries: "Uganda · Rwanda", number: "03" },
];

function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" />
            THOUGHTFUL TRAVEL ACROSS EAST AFRICA
          </p>
          <h1 id="home-title">
            The journey
            <br />
            is part of the <em>story.</em>
          </h1>
          <p className={styles.heroIntro}>
            Find your route, choose the seats that suit you, and see your fare
            before you book. A simpler way to get where you&apos;re going.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} href="/booking">
              Explore today&apos;s departures <span aria-hidden="true">↗</span>
            </Link>
            <a className={styles.secondaryLink} href="#routes">
              Discover our routes <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className={styles.regions}>
            <span>UG</span>
            <span>KE</span>
            <span>RW</span>
            <span>CD</span>
            <span>Connecting four countries</span>
          </p>
        </div>

        <div className={styles.heroImage}>
          <div
            className={styles.photo}
            role="img"
            aria-label="A coach ready for a journey"
          />
          <div className={styles.imageCaption}>
            <span>THE ROAD AHEAD</span>
            <span>01 — EAST AFRICA</span>
          </div>
          <span className={styles.imageIndex} aria-hidden="true">
            R / 01
          </span>
        </div>
        <a className={styles.scrollHint} href="#routes">
          <span aria-hidden="true" />
          SCROLL TO EXPLORE
        </a>
      </section>

      <section className={styles.routes} id="routes" aria-labelledby="routes-title">
        <div className={styles.routesIntro}>
          <p className={styles.eyebrow}>THREE CORRIDORS. SIX DIRECTIONS.</p>
          <h2 id="routes-title">
            A little closer
            <br />
            to <em>everywhere.</em>
          </h2>
          <p>
            Explore our regional connections. Today&apos;s departures and seat
            availability are shown when you browse trips.
          </p>
        </div>

        <ol className={styles.routeList}>
          {corridors.map((route) => (
            <li key={route.number}>
              <span className={styles.routeNumber}>{route.number}</span>
              <div className={styles.routeNames}>
                <span>{route.cities[0]}</span>
                <span className={styles.routeArrow} aria-hidden="true">↔</span>
                <span>{route.cities[1]}</span>
              </div>
              <span className={styles.routeCountries}>{route.countries}</span>
              <Link
                className={styles.routeLink}
                href="/booking"
                aria-label={`See today's trips for ${route.cities[0]} and ${route.cities[1]}`}
              >
                <span>View today&apos;s trips</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.bookingNote} aria-labelledby="booking-title">
        <div className={styles.noteImage} role="img" aria-label="A scenic road through the region" />
        <div className={styles.noteCopy}>
          <p className={styles.eyebrow}>A BETTER WAY TO GET THERE</p>
          <h2 id="booking-title">
            Your trip,
            <br />
            your <em>pace.</em>
          </h2>
          <p>
            Check the route and fare, select the seats you want, and see your
            total update as you go. Simple, clear, and ready when you are.
          </p>
          <Link className={styles.textLink} href="/booking">
            Find a trip for today <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className={styles.finalCta}>
        <p className={styles.eyebrow}>YOUR NEXT JOURNEY STARTS HERE</p>
        <h2>
          Ready for the
          <br />
          <em>road ahead?</em>
        </h2>
        <Link className={styles.ctaLink} href="/booking">
          Explore departures <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <footer className={styles.footer}>
        <Link className={styles.footerBrand} href="/" aria-label="RideLink home">
          <span aria-hidden="true">R</span> RideLink
        </Link>
        <p>Go places. Feel good getting there.</p>
        <Link href="/booking">
          Browse today&apos;s trips <span aria-hidden="true">↗</span>
        </Link>
      </footer>
    </main>
  );
}

export default Home;
