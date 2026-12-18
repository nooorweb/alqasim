"use client";

import { useState } from "react";
import Image from "next/image";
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
  const [paused, setPaused] = useState(false);

  return (
    <section className={styles.section} aria-labelledby="affiliations-title">
      <div className="container">
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>Our Affiliations</p>
            <h2 id="affiliations-title">We are affiliated with</h2>
          </div>
          <button
            type="button"
            className={styles.control}
            aria-label={paused ? "Resume affiliation carousel" : "Pause affiliation carousel"}
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            <i className={`fa-solid ${paused ? "fa-play" : "fa-pause"}`} aria-hidden="true" />
            <span>{paused ? "Resume" : "Pause"}</span>
          </button>
        </div>
        <div className={styles.viewport} role="region" aria-label="Affiliation logos" tabIndex={0}>
          <div className={styles.track} style={{ animationPlayState: paused ? "paused" : undefined }}>
            {[0, 1].map((copy) => (
              <ul className={styles.group} key={copy} aria-label={copy === 0 ? "Affiliated organizations" : undefined} aria-hidden={copy === 1 ? true : undefined}>
                {affiliations.map(({ image, name }) => (
                  <li className={styles.card} key={image}>
                    <Image
                      src={`/assets/images/affiliations/${image}.jpg`}
                      alt={copy === 0 ? name : ""}
                      width={160}
                      height={120}
                      className={styles.logo}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
