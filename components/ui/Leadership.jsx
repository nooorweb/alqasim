import Image from "next/image";
import Link from "next/link";
import styles from "./Leadership.module.css";

export default function Leadership() {
  return (
    <section className={`section-padding ${styles.section}`} aria-labelledby="leadership-title">
      <div className="container">
        <div className="row align-items-center gy-4 gx-4 gx-lg-5">
          <div className="col-lg-6">
            <figure className={styles.portrait}>
              <Image src="/assets/images/leadership/ceo-office.jpg" alt="Al Qasim Institute's CEO at his office desk" width={1280} height={853} sizes="(max-width: 991px) 100vw, 50vw" />
              <figcaption>Chief Executive Officer <span>Al Qasim Institute Bannu</span></figcaption>
            </figure>
          </div>
          <div className="col-lg-6">
            <p className={styles.eyebrow}>Meet Our CEO</p>
            <h2 id="leadership-title">Guiding learning. Building futures.</h2>
            <p className={styles.description}>
              At Al Qasim Institute, our focus is on helping students build practical skills and the confidence to use them. Our leadership supports the teachers, training, and learning opportunities that bring that purpose to life.
            </p>
            <div className={styles.moments}>
              <figure>
                <Image src="/assets/images/leadership/ceo-workshop-speaking.jpg" alt="The CEO speaking at a communication skills development workshop" width={1280} height={853} sizes="(max-width: 575px) 50vw, 25vw" />
                <figcaption>Communication skills workshop</figcaption>
              </figure>
              <figure>
                <Image src="/assets/images/leadership/ceo-workshop-award.jpg" alt="The CEO at an award presentation during the workshop" width={1280} height={853} sizes="(max-width: 575px) 50vw, 25vw" />
                <figcaption>Community engagement</figcaption>
              </figure>
            </div>
            <Link href="/contact" className="cta">
              <span>Contact Our Team</span>
              <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true">
                <path d="M1,5 L11,5" />
                <polyline points="8 1 12 5 8 9" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
