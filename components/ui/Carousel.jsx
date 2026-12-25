"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/a11y";
import styles from "./Carousel.module.css";

export default function Carousel({ id, label, variant = "cards", children }) {
  const items = Children.toArray(children);
  const [swiper, setSwiper] = useState(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(true);
  const [layoutVersion, setLayoutVersion] = useState(0);
  const interrupted = useRef(null);
  const speed = variant === "logos" ? 4000 : 6000;
  const playing = motionAllowed && !paused && !hovered && !focused && !dragging && visible;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!preference.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    preference.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      preference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  const freeze = useCallback((instance) => {
    if (!instance || instance.destroyed) return;
    const position = instance.getTranslate();
    // Swiper's hover pause waits for a transition; freeze a long, linear slide immediately.
    if (instance.animating && !interrupted.current) {
      const step = instance.slidesSizesGrid[instance.activeIndex] + Number(instance.params.spaceBetween);
      interrupted.current = {
        index: instance.activeIndex,
        duration: speed * Math.abs(instance.translate - position) / step,
      };
    }
    instance.autoplay.stop();
    instance.setTransition(0);
    instance.setTranslate(position);
    instance.animating = false;
  }, [speed]);

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    swiper.wrapperEl.setAttribute("aria-live", playing ? "off" : "polite");
    if (!playing) {
      freeze(swiper);
      return;
    }
    const start = () => {
      if (swiper.destroyed) return;
      const previous = interrupted.current;
      interrupted.current = null;
      swiper.params.speed = speed;
      swiper.autoplay.start();
      if (previous && previous.index === swiper.activeIndex) {
        swiper.slideTo(swiper.activeIndex, Math.max(1, previous.duration), true, true);
      }
    };
    if (swiper.animating) {
      swiper.once("transitionEnd", start);
      return () => swiper.off("transitionEnd", start);
    }
    start();
  }, [swiper, playing, layoutVersion, freeze, speed]);

  function navigate(direction) {
    if (!swiper || swiper.destroyed) return;
    freeze(swiper);
    interrupted.current = null;
    swiper.params.speed = motionAllowed ? 400 : 0;
    if (direction === "next") swiper.slideNext(swiper.params.speed);
    else swiper.slidePrev(swiper.params.speed);
  }

  const desktopSlides = variant === "logos" ? 5 : 3;

  return (
    <div
      className={`${styles.carousel} ${styles[variant]}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        navigate(event.key === "ArrowRight" ? "next" : "previous");
      }}
    >
      <Swiper
        id={id}
        className={styles.slider}
        modules={[A11y, Autoplay]}
        dir="ltr"
        loop
        speed={speed}
        slidesPerView={variant === "logos" ? 2 : 1}
        spaceBetween={16}
        breakpoints={{
          576: { slidesPerView: variant === "logos" ? 3 : 2, spaceBetween: 24 },
          992: { slidesPerView: variant === "logos" ? 4 : 3, spaceBetween: 24 },
          1200: { slidesPerView: desktopSlides, spaceBetween: 24 },
        }}
        autoplay={{ enabled: false, delay: 1, disableOnInteraction: false }}
        a11y={{
          containerRole: "group",
          containerMessage: label,
          itemRoleDescriptionMessage: "slide",
          slideLabelMessage: "{{index}} of {{slidesLength}}",
        }}
        grabCursor
        watchSlidesProgress
        onSwiper={setSwiper}
        onTouchStart={(instance) => {
          freeze(instance);
          interrupted.current = null;
          instance.params.speed = motionAllowed ? 400 : 0;
          setDragging(true);
        }}
        onTouchEnd={() => setDragging(false)}
        onBeforeResize={(instance) => {
          freeze(instance);
          interrupted.current = null;
        }}
        onResize={() => setLayoutVersion((version) => version + 1)}
      >
        {items.map((item, index) => (
          <SwiperSlide className={styles.slide} key={item.key ?? index}>
            {item}
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={styles.controls} role="group" aria-label={`${label} controls`}>
        <button type="button" aria-controls={id} aria-label={`Previous ${label} slide`} onClick={() => navigate("previous")}>
          <i className="fa-solid fa-chevron-left" aria-hidden="true" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          aria-controls={id}
          aria-label={motionAllowed ? `${paused ? "Resume" : "Pause"} ${label} autoplay` : `${label}: reduced motion enabled`}
          aria-pressed={paused}
          disabled={!motionAllowed}
          onClick={() => setPaused(!paused)}
        >
          <i className={`fa-solid ${paused || !motionAllowed ? "fa-play" : "fa-pause"}`} aria-hidden="true" />
          <span>{!motionAllowed ? "Motion reduced" : paused ? "Resume" : "Pause"}</span>
        </button>
        <button type="button" aria-controls={id} aria-label={`Next ${label} slide`} onClick={() => navigate("next")}>
          <span>Next</span>
          <i className="fa-solid fa-chevron-right" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
