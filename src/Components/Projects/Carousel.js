import { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function Carousel({ slides, label }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(null);
  const step = (by) => setIndex((i) => (i + by + slides.length) % slides.length);

  const multiple = slides.length > 1;

  if (!multiple) {
    const [slide] = slides;
    return (
      <figure className="carousel">
        <div className="viewport">
          <div className="slide">
            <img src={slide.src} alt={slide.caption || label} />
          </div>
        </div>
        {slide.caption && <figcaption className="caption">{slide.caption}</figcaption>}
      </figure>
    );
  }

  const onTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const moved = e.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  return (
    <div
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${label} gallery`}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        className="viewport"
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, i) => (
            <div className="slide" key={i} aria-hidden={i !== index}>
              <img src={slide.src} alt={slide.caption || label} />
            </div>
          ))}
        </div>
        <button className="carouselNav prev" onClick={() => step(-1)} aria-label="Previous image">
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <button className="carouselNav next" onClick={() => step(1)} aria-label="Next image">
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
      <p className="caption" aria-live="polite">{slides[index].caption}</p>
      <div className="thumbs">
        {slides.map((slide, i) => (
          <button
            key={i}
            className={i === index ? "active" : ""}
            onClick={() => setIndex(i)}
            aria-label={`Show image ${i + 1}`}
            aria-current={i === index}
          >
            <img src={slide.src} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
