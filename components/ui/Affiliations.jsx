import Image from "next/image";
import Carousel from "./Carousel";
import styles from "./Affiliations.module.css";

const affiliations = [
  { image: "cisco", name: "Cisco" },
  { image: "technical-trade-testing-board", name: "Technical Trade Testing Board" },
  { image: "bannu-youth-development-council", name: "Bannu Youth Development Council" },
  { image: "cisco-networking-academy", name: "Cisco Networking Academy" },
  { image: "deputy-commissioner-bannu", name: "Deputy Commissioner Bannu" },
  { image: "cisco-networking-academy-partner", name: "Cisco Networking Academy Partner" },
];

export default function Affiliations() {
  return (
    <section className={styles.section} aria-labelledby="affiliations-title">
      <div className="container">
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>Our Affiliations</p>
            <h2 id="affiliations-title">We are affiliated with</h2>
          </div>
        </div>
        <Carousel id="affiliations-carousel" label="Affiliation logos" variant="logos">
          {affiliations.map(({ image, name }) => (
            <div className={styles.card} key={image}>
              <Image
                src={`/assets/images/affiliations/${image}.jpg`}
                alt={name}
                width={160}
                height={120}
                className={styles.logo}
              />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
