import Link from "next/link";
import Image from "next/image";
import styles from "./home.module.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Affiliations from "@/components/ui/Affiliations";
import Leadership from "@/components/ui/Leadership";

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
      <section id="home" className={styles.hero} aria-labelledby="hero-heading">
        <div className="container">
          <div className="row align-items-center gy-5 gx-lg-5">
            <div className="col-lg-6">
              <div className={styles.heroContent}>
                <span className={styles.eyebrow}>Al Qasim Institute &middot; Bannu City</span>
                <h1 id="hero-heading" className={styles.heroHeading}>
                  Empower Your Future with <span>Practical Skills</span> &amp; Modern Education
                </h1>
                <p className={styles.heroDescription}>
                  Build your next chapter with practical IT training, English language
                  &amp; IELTS preparation, and professional technical courses, right here in Bannu.
                </p>
                <div className={styles.actions}>
                  <Link href="/courses" className={styles.primaryButton}>Explore Courses</Link>
                  <Link href="/registration" className={styles.secondaryButton}>Apply Online</Link>
                </div>
                <div className={styles.popular} aria-label="Popular courses">
                  <span>Popular courses</span>
                  <Link href="/courses?search=DIT">DIT Diploma</Link>
                  <Link href="/courses?search=IELTS">IELTS &amp; English</Link>
                  <Link href="/courses?search=Web">Web Development</Link>
                  <Link href="/courses?search=Rigger">Rigger Training</Link>
                </div>
                <Link href="/verify" className={styles.verifyLink}>
                  <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                  Already a graduate? Verify your certificate
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <figure className={styles.heroPhoto}>
                <Image
                  src="/assets/images/campus/english-class.webp"
                  alt="An Al Qasim instructor teaching English greetings and conversation to students in class"
                  width={1280}
                  height={960}
                  sizes="(max-width: 991px) 100vw, 50vw"
                  priority
                />
                <figcaption className={styles.photoCaption}>
                  <div>
                    <span>Inside our classrooms</span>
                    <strong>Real learning. Practical confidence.</strong>
                  </div>
                  <Link href="/gallery">View gallery</Link>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* START COUNTER */}
      <section className={`count_area counter_feature ${styles.counters}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single-counter count_one">
                <span className="ti-medall-alt sc_one"></span>
                <h2 className="counter-num">10+</h2>
                <p>Years of Academic Excellence</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single-counter count_two">
                <span className="ti-folder sc_two"></span>
                <h2 className="counter-num">50+</h2>
                <p>Certified Diplomas &amp; Courses</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single-counter count_three">
                <span className="ti-user sc_three"></span>
                <h2 className="counter-num">7,500+</h2>
                <p>Graduated Alumni</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single-counter count_four">
                <span className="ti-id-badge sc_four"></span>
                <h2 className="counter-num">98%</h2>
                <p>Certification Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END COUNTER */}

      <Affiliations />

      {/* START ABOUT US HOME ONE */}
      <section className="ab_one section-padding">
        <div className="container">
          <div className="row align-items-center gy-5 gx-lg-5">
            <div className="col-lg-6 col-sm-12 col-xs-12">
              <figure className={styles.aboutPhoto}>
                <Image
                  src="/assets/images/campus/classroom-learning.webp"
                  alt="An instructor leading a classroom discussion with Al Qasim students in the computer lab"
                  width={1040}
                  height={585}
                  sizes="(max-width: 991px) 100vw, 50vw"
                />
                <figcaption>Guided by our teachers. Built around our students.</figcaption>
              </figure>
            </div>
            <div className="col-lg-6 col-sm-12 col-xs-12">
              <div className="ab_content">
                <span className={styles.eyebrow}>Learn today. Lead tomorrow.</span>
                <h2>Empowering Minds with Practical Technical &amp; Language Mastery</h2>
                <p>Al Qasim Institute Bannu is a trusted hub for English communication, professional IT education, safety certifications, and career empowerment. Join us today to build skills that shape your future.</p>
              </div>
              <div className="abmv">
                <i className="fa-solid fa-desktop"></i>
                <h4>Modern Computing &amp; Audio-Visual Labs</h4>
                <p>High-speed workstations equipped for live software development, graphics rendering, and language listening practice.</p>
              </div>
              <div className="abmv">
                <i className="fa-solid fa-certificate"></i>
                <h4>Recognized Diplomas &amp; Verified Certifications</h4>
                <p>Industry-aligned curricula recognized by technical boards with authentic online verification for every graduate.</p>
              </div>
              <div className="cta_two">
                <Link href="/about" className="cta">
                  <span>Discover More</span>
                  <svg width="13px" height="10px" viewBox="0 0 13 10">
                    <path d="M1,5 L11,5"></path>
                    <polyline points="8 1 12 5 8 9"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END ABOUT US HOME ONE */}

      {/* START TOP PROMO FEATURES */}
      <section className="tp_feature section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h4>Our Foundation</h4>
            <h2>Built on Core Values That Shape Tomorrow's Leaders</h2>
            <p>We are built on strong principles that guide educational excellence at Al Qasim Institute Bannu.</p>
          </div>
          <div className="row">
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tp">
                <h3>Our Vision</h3>
                <i className="fa-solid fa-eye"></i>
                <p>To be a leading center of excellence empowering learners with practical knowledge, skills, and values to thrive globally.</p>
                <Link href="/about" className="cta">
                  <span>Learn More</span>
                  <svg width="13px" height="10px" viewBox="0 0 13 10">
                    <path d="M1,5 L11,5"></path>
                    <polyline points="8 1 12 5 8 9"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tp st_one">
                <h3>Our Mission</h3>
                <i className="fa-solid fa-bullseye"></i>
                <p>Deliver affordable, high-quality education in English, computing, and professional technical development.</p>
                <Link href="/about" className="cta">
                  <span>Learn More</span>
                  <svg width="13px" height="10px" viewBox="0 0 13 10">
                    <path d="M1,5 L11,5"></path>
                    <polyline points="8 1 12 5 8 9"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tp st_two">
                <h3>Core Values</h3>
                <i className="fa-solid fa-heart"></i>
                <p>Upholding the highest standards of integrity, excellence, innovation, and equal opportunity for every student.</p>
                <Link href="/about" className="cta">
                  <span>Learn More</span>
                  <svg width="13px" height="10px" viewBox="0 0 13 10">
                    <path d="M1,5 L11,5"></path>
                    <polyline points="8 1 12 5 8 9"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tp st_three">
                <h3>Lifetime Support</h3>
                <i className="fa-solid fa-user-shield"></i>
                <p>Dedicated academic counseling, career placement assistance, and continuous alumni mentorship.</p>
                <Link href="/contact" className="cta">
                  <span>Learn More</span>
                  <svg width="13px" height="10px" viewBox="0 0 13 10">
                    <path d="M1,5 L11,5"></path>
                    <polyline points="8 1 12 5 8 9"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END TOP PROMO FEATURES */}

      {/* START TOPIC / CATEGORIES */}
      <section className="topic_content_p2 section-padding">
        <div className="container">
          <div className="section-title">
            <h4>Academic Departments</h4>
            <h2>Explore Our Specialized Training Departments</h2>
            <p>Career-focused disciplines equipping students with in-demand technical, linguistic, and vocational expertise.</p>
          </div>
          <div className="row">
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tca sc_one">
                <i className="fa-solid fa-language category-icon" aria-hidden="true" />
                <h2><Link href="/departments">English Mastery &amp; IELTS</Link></h2>
                <span>3 Programs</span>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tca sc_two">
                <i className="fa-solid fa-computer category-icon" aria-hidden="true" />
                <h2><Link href="/departments">Diploma in IT (DIT)</Link></h2>
                <span>1-Year Recognized</span>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tca sc_three">
                <i className="fa-solid fa-code category-icon" aria-hidden="true" />
                <h2><Link href="/departments">Web Development</Link></h2>
                <span>Full-Stack Track</span>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tca sc_four">
                <i className="fa-solid fa-palette category-icon" aria-hidden="true" />
                <h2><Link href="/departments">Graphic Design &amp; Media</Link></h2>
                <span>Creative Studio</span>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tca sc_five">
                <i className="fa-solid fa-keyboard category-icon" aria-hidden="true" />
                <h2><Link href="/departments">Computer Basics &amp; CIT</Link></h2>
                <span>6-Month Fast Track</span>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tca sc_six">
                <i className="fa-solid fa-network-wired category-icon" aria-hidden="true" />
                <h2><Link href="/departments">Hardware &amp; Networks</Link></h2>
                <span>Practical Lab</span>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tca sc_seven">
                <i className="fa-solid fa-helmet-safety category-icon" aria-hidden="true" />
                <h2><Link href="/departments">Safety &amp; Rigger Trades</Link></h2>
                <span>Industrial Training</span>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12">
              <div className="single_tca sc_eight">
                <i className="fa-solid fa-file-lines category-icon" aria-hidden="true" />
                <h2><Link href="/departments">Office Automation</Link></h2>
                <span>QuickBooks &amp; Office</span>
              </div>
            </div>
            <div className="col-lg-12 text-center">
              <div className="cc_btn">
                <Link href="/departments" className="cta">
                  <span>View All Departments</span>
                  <svg width="13px" height="10px" viewBox="0 0 13 10">
                    <path d="M1,5 L11,5"></path>
                    <polyline points="8 1 12 5 8 9"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END TOPIC */}

      {/* START WHY CHOOSE US */}
      <section className="marketing_content_area section-padding">
        <div className="container">
          <div className="section-title">
            <h4>Institutional Advantages</h4>
            <h2>Why Choose Al Qasim Institute Bannu?</h2>
            <p>Proven educational standards combining deep theoretical mastery with rigorous hands-on lab training.</p>
          </div>
          <div className="row">
            <div className="col-lg-4 col-sm-6 col-xs-12">
              <div className="single_feature_one">
                <div className="sf_top">
                  <i className="fa-solid fa-user-graduate"></i>
                  <h2><Link href="/about">Professional &amp; <br />Certified Trainers</Link></h2>
                </div>
                <p>Learn directly from industry experts with proven track records and years of practical experience in modern education.</p>
                <Link href="/about">Read More <i className="fa-solid fa-arrow-right"></i></Link>
              </div>
            </div>
            <div className="col-lg-4 col-sm-6 col-xs-12">
              <div className="single_feature_one">
                <div className="sf_top">
                  <i className="fa-solid fa-laptop-code"></i>
                  <h2><Link href="/courses">Practical Learning <br />Approach</Link></h2>
                </div>
                <p>Hands-on training with real-world projects, live portfolios, and practical computer lab scenarios.</p>
                <Link href="/courses">Read More <i className="fa-solid fa-arrow-right"></i></Link>
              </div>
            </div>
            <div className="col-lg-4 col-sm-6 col-xs-12">
              <div className="single_feature_one">
                <div className="sf_top">
                  <i className="fa-solid fa-chalkboard-user"></i>
                  <h2><Link href="/about">Modern Teaching <br />Methods</Link></h2>
                </div>
                <p>Interactive audio-visual labs, updated curricula, and individualized student mentoring for every skill level.</p>
                <Link href="/about">Read More <i className="fa-solid fa-arrow-right"></i></Link>
              </div>
            </div>
            <div className="col-lg-4 col-sm-6 col-xs-12">
              <div className="single_feature_one">
                <div className="sf_top">
                  <i className="fa-solid fa-certificate"></i>
                  <h2><Link href="/verify">Recognized <br />Certifications</Link></h2>
                </div>
                <p>Official diplomas recognized across domestic and international employment markets with online QR verification.</p>
                <Link href="/verify">Read More <i className="fa-solid fa-arrow-right"></i></Link>
              </div>
            </div>
            <div className="col-lg-4 col-sm-6 col-xs-12">
              <div className="single_feature_one">
                <div className="sf_top">
                  <i className="fa-solid fa-briefcase"></i>
                  <h2>Career Placement <br />Support</h2>
                </div>
                <p>Resume workshops, mock interviews, freelancing masterclasses, and corporate referral networks.</p>
              </div>
            </div>
            <div className="col-lg-4 col-sm-6 col-xs-12">
              <div className="single_feature_one">
                <div className="sf_top">
                  <i className="fa-solid fa-clock"></i>
                  <h2><Link href="/registration">Flexible Batch <br />Schedules</Link></h2>
                </div>
                <p>Morning and evening shifts with dedicated male and female classes designed for student convenience.</p>
                <Link href="/registration">Read More <i className="fa-solid fa-arrow-right"></i></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END WHY CHOOSE US */}

      {/* START TOP COURSES */}
      <div className="best-course section-padding">
        <div className="container">
          <div className="section-title">
            <h4>Featured Courses</h4>
            <h2>Top-Rated Diplomas &amp; Certification Programs</h2>
            <p>Industry-aligned training verified by leading technical boards with job-ready practical syllabi.</p>
          </div>
          <div className="course-list row">
            {/* Course 1 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-12">
              <div className="course-item d-flex">
                <div className="course-inner">
                  <div className="course-img">
                    <img src="/assets/images/course/c1.png" alt="English Proficiency & Spoken Mastery" />
                    <div className="course-price">3 Months</div>
                  </div>
                  <div className="course-content">
                    <div className="ccategory"><Link href="/departments">Language Department</Link></div>
                    <h3><Link href="/courses">English Proficiency &amp; Spoken Mastery</Link></h3>
                    <div className="crating">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <span>4.9 / 1,200+ Students</span>
                    </div>
                    <div className="cmeta">
                      <span>
                        <svg fill="none" viewBox="0 0 20 20"><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.376 6.25H3.126a.625.625 0 00-.626.625v8.75c0 .345.28.625.625.625h11.25c.346 0 .626-.28.626-.625v-8.75a.625.625 0 00-.625-.625z"/><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3.75h11.875a.625.625 0 01.625.625v9.375"/></svg>
                        36 Sessions
                      </span>
                      <span className="cmtime">
                        <svg fill="none" viewBox="0 0 20 20"><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 5.625V10h4.375"/><path stroke="#2c7aff" strokeMiterlimit="10" strokeWidth="1.5" d="M10 16.875a6.875 6.875 0 100-13.75 6.875 6.875 0 000 13.75z"/><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.303 2.045l2.652 2.652M2.045 4.697l2.652-2.652"/></svg>
                        3 Months
                      </span>
                    </div>
                  </div>
                </div>
                <div className="course-hover align-self-center">
                  <div className="chover_content">
                    <div className="ccategory"><Link href="/departments">Language Department</Link></div>
                    <h3><Link href="/courses">English Proficiency &amp; Spoken Mastery</Link></h3>
                    <div className="hcourse-price">Rs. 15,000</div>
                    <p>Advanced grammar, public speaking, interview preparation, and IELTS coaching.</p>
                    <div className="hcmeta">
                      <span>
                        <img src="/assets/images/all-img/avator.png" alt="Sir Arsalan" />
                        <Link href="/departments">Sir Arsalan</Link>
                      </span>
                      <span><i className="fa-solid fa-star"></i> 4.9 (1.2k)</span>
                    </div>
                    <div className="text-center">
                      <Link href="/registration" className="cta">
                        <span>Enroll Now</span>
                        <svg width="13px" height="10px" viewBox="0 0 13 10">
                          <path d="M1,5 L11,5"></path>
                          <polyline points="8 1 12 5 8 9"></polyline>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Course 2 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-12">
              <div className="course-item d-flex">
                <div className="course-inner">
                  <div className="course-img">
                    <img src="/assets/images/course/c2.png" alt="Diploma in Information Technology (DIT)" />
                    <div className="course-price">1 Year</div>
                  </div>
                  <div className="course-content">
                    <div className="ccategory"><Link href="/departments">IT Department</Link></div>
                    <h3><Link href="/courses">Diploma in Information Technology (DIT)</Link></h3>
                    <div className="crating">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <span>5.0 / 2,400+ Students</span>
                    </div>
                    <div className="cmeta">
                      <span>
                        <svg fill="none" viewBox="0 0 20 20"><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.376 6.25H3.126a.625.625 0 00-.626.625v8.75c0 .345.28.625.625.625h11.25c.346 0 .626-.28.626-.625v-8.75a.625.625 0 00-.625-.625z"/><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3.75h11.875a.625.625 0 01.625.625v9.375"/></svg>
                        12 Months
                      </span>
                      <span className="cmtime">
                        <svg fill="none" viewBox="0 0 20 20"><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 5.625V10h4.375"/><path stroke="#2c7aff" strokeMiterlimit="10" strokeWidth="1.5" d="M10 16.875a6.875 6.875 0 100-13.75 6.875 6.875 0 000 13.75z"/><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.303 2.045l2.652 2.652M2.045 4.697l2.652-2.652"/></svg>
                        KP BTE Recognized
                      </span>
                    </div>
                  </div>
                </div>
                <div className="course-hover align-self-center">
                  <div className="chover_content">
                    <div className="ccategory"><Link href="/departments">IT Department</Link></div>
                    <h3><Link href="/courses">Diploma in Information Technology (DIT)</Link></h3>
                    <div className="hcourse-price">Rs. 18,000</div>
                    <p>Complete computer science fundamentals, office suite, database management, and programming.</p>
                    <div className="hcmeta">
                      <span>
                        <img src="/assets/images/all-img/avator.png" alt="Sir Ibrahim" />
                        <Link href="/departments">Sir Ibrahim</Link>
                      </span>
                      <span><i className="fa-solid fa-star"></i> 5.0 (2.4k)</span>
                    </div>
                    <div className="text-center">
                      <Link href="/registration" className="cta">
                        <span>Enroll Now</span>
                        <svg width="13px" height="10px" viewBox="0 0 13 10">
                          <path d="M1,5 L11,5"></path>
                          <polyline points="8 1 12 5 8 9"></polyline>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Course 3 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-12">
              <div className="course-item d-flex">
                <div className="course-inner">
                  <div className="course-img">
                    <img src="/assets/images/course/c3.png" alt="Full-Stack Web & Software Development" />
                    <div className="course-price">6 Months</div>
                  </div>
                  <div className="course-content">
                    <div className="ccategory"><Link href="/departments">Software Department</Link></div>
                    <h3><Link href="/courses">Full-Stack Web &amp; Software Development</Link></h3>
                    <div className="crating">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <span>4.8 / 950+ Students</span>
                    </div>
                    <div className="cmeta">
                      <span>
                        <svg fill="none" viewBox="0 0 20 20"><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.376 6.25H3.126a.625.625 0 00-.626.625v8.75c0 .345.28.625.625.625h11.25c.346 0 .626-.28.626-.625v-8.75a.625.625 0 00-.625-.625z"/><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3.75h11.875a.625.625 0 01.625.625v9.375"/></svg>
                        48 Lessons
                      </span>
                      <span className="cmtime">
                        <svg fill="none" viewBox="0 0 20 20"><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 5.625V10h4.375"/><path stroke="#2c7aff" strokeMiterlimit="10" strokeWidth="1.5" d="M10 16.875a6.875 6.875 0 100-13.75 6.875 6.875 0 000 13.75z"/><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.303 2.045l2.652 2.652M2.045 4.697l2.652-2.652"/></svg>
                        6 Months
                      </span>
                    </div>
                  </div>
                </div>
                <div className="course-hover align-self-center">
                  <div className="chover_content">
                    <div className="ccategory"><Link href="/departments">Software Department</Link></div>
                    <h3><Link href="/courses">Full-Stack Web &amp; Software Development</Link></h3>
                    <div className="hcourse-price">Rs. 20,000</div>
                    <p>Modern frontend with HTML, CSS, JavaScript, React, and backend API integration.</p>
                    <div className="hcmeta">
                      <span>
                        <img src="/assets/images/all-img/avator.png" alt="Engr. Muhammad Qasim" />
                        <Link href="/departments">Engr. M. Qasim</Link>
                      </span>
                      <span><i className="fa-solid fa-star"></i> 4.8 (950)</span>
                    </div>
                    <div className="text-center">
                      <Link href="/registration" className="cta">
                        <span>Enroll Now</span>
                        <svg width="13px" height="10px" viewBox="0 0 13 10">
                          <path d="M1,5 L11,5"></path>
                          <polyline points="8 1 12 5 8 9"></polyline>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Course 4 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-12">
              <div className="course-item d-flex">
                <div className="course-inner">
                  <div className="course-img">
                    <img src="/assets/images/course/c4.png" alt="Graphic Designing & Creative Media" />
                    <div className="course-price">4 Months</div>
                  </div>
                  <div className="course-content">
                    <div className="ccategory"><Link href="/departments">Media Department</Link></div>
                    <h3><Link href="/courses">Graphic Designing &amp; Creative Media</Link></h3>
                    <div className="crating">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <span>4.9 / 1,400+ Students</span>
                    </div>
                    <div className="cmeta">
                      <span>
                        <svg fill="none" viewBox="0 0 20 20"><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.376 6.25H3.126a.625.625 0 00-.626.625v8.75c0 .345.28.625.625.625h11.25c.346 0 .626-.28.626-.625v-8.75a.625.625 0 00-.625-.625z"/><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3.75h11.875a.625.625 0 01.625.625v9.375"/></svg>
                        32 Lessons
                      </span>
                      <span className="cmtime">
                        <svg fill="none" viewBox="0 0 20 20"><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 5.625V10h4.375"/><path stroke="#2c7aff" strokeMiterlimit="10" strokeWidth="1.5" d="M10 16.875a6.875 6.875 0 100-13.75 6.875 6.875 0 000 13.75z"/><path stroke="#2c7aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.303 2.045l2.652 2.652M2.045 4.697l2.652-2.652"/></svg>
                        4 Months
                      </span>
                    </div>
                  </div>
                </div>
                <div className="course-hover align-self-center">
                  <div className="chover_content">
                    <div className="ccategory"><Link href="/departments">Media Department</Link></div>
                    <h3><Link href="/courses">Graphic Designing &amp; Creative Media</Link></h3>
                    <div className="hcourse-price">Rs. 12,000</div>
                    <p>Adobe Photoshop, Illustrator, vector branding, logo design, and freelance portfolio building.</p>
                    <div className="hcmeta">
                      <span>
                        <img src="/assets/images/all-img/avator.png" alt="Sir Farhan" />
                        <Link href="/departments">Sir Farhan</Link>
                      </span>
                      <span><i className="fa-solid fa-star"></i> 4.9 (1.4k)</span>
                    </div>
                    <div className="text-center">
                      <Link href="/registration" className="cta">
                        <span>Enroll Now</span>
                        <svg width="13px" height="10px" viewBox="0 0 13 10">
                          <path d="M1,5 L11,5"></path>
                          <polyline points="8 1 12 5 8 9"></polyline>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* END TOP COURSES */}

      <Leadership />

      {/* START TESTIMONIALS */}
      <section className="testi_home_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h4>Student Testimonials</h4>
            <h2>What Our Graduated Students Say</h2>
            <p>Real stories from alumni who built successful careers in software development, design, and language teaching.</p>
          </div>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6 col-12">
              <div className="testimonial shadow-sm p-4 bg-white rounded-3 h-100">
                <div className="testi_pic_title d-flex align-items-center mb-3">
                  <div className="pic me-3">
                    <img src="/assets/images/all-img/t1.png" alt="Ahmed Ali Khan" className="rounded-circle" width="60" height="60" />
                  </div>
                  <div>
                    <h4 className="mb-0">Ahmed Ali Khan</h4>
                    <small className="text-muted">Frontend Developer, TechSol</small>
                  </div>
                </div>
                <p>Al Qasim Institute Bannu helped me transition into a successful software developer role. The practical approach and expert guidance were invaluable.</p>
                <div className="text-warning mt-3">
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star"></i>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-12">
              <div className="testimonial shadow-sm p-4 bg-white rounded-3 h-100">
                <div className="testi_pic_title d-flex align-items-center mb-3">
                  <div className="pic me-3">
                    <img src="/assets/images/all-img/t2.png" alt="Fatima Noor" className="rounded-circle" width="60" height="60" />
                  </div>
                  <div>
                    <h4 className="mb-0">Fatima Noor</h4>
                    <small className="text-muted">Full-Stack Developer</small>
                  </div>
                </div>
                <p>The courses are well-structured and the instructors are true industry experts. I landed my dream tech job within 3 months of completing my diploma.</p>
                <div className="text-warning mt-3">
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star"></i>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-12">
              <div className="testimonial shadow-sm p-4 bg-white rounded-3 h-100">
                <div className="testi_pic_title d-flex align-items-center mb-3">
                  <div className="pic me-3">
                    <img src="/assets/images/all-img/t3.png" alt="Hassan Shah" className="rounded-circle" width="60" height="60" />
                  </div>
                  <div>
                    <h4 className="mb-0">Hassan Shah</h4>
                    <small className="text-muted">UI/UX Designer, Creative Studio</small>
                  </div>
                </div>
                <p>The hands-on projects, modern labs, and real-world scenarios made learning engaging and practical. Highly recommended for ambitious students.</p>
                <div className="text-warning mt-3">
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star me-1"></i>
                  <i className="fa fa-star"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END TESTIMONIALS */}

      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
