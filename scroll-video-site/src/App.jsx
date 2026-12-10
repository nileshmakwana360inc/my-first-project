import { useEffect, useRef, useState } from "react";

const VIDEO_SRC =
  "https://cdn.dribbble.com/userupload/17956621/file/large-ce884bb47d10a75b9a451db4b6b95494.mp4";

const HOME_FEATURES = [
  {
    step: "01 · SMOOTH LERP SCROLL",
    title: "Zero-Jitter Scroll Interpolation",
    desc: "Direct scroll jump na badle requestAnimationFrame ane damping factor thi motion soft ane natural lage che.",
  },
  {
    step: "02 · STICKY MOTION STAGE",
    title: "Scroll-Synced Video & Scale",
    desc: "Scroll depth sathe video frame ane container scale smoothly transition kare che.",
  },
  {
    step: "03 · VIEWPORT REVEAL",
    title: "Staggered Card Entrance",
    desc: "Mouse scroll karta sections ane cards viewport ma aave tyare smoothly reveal thay che.",
  },
];

const lerp = (start, end, factor) => start + (end - start) * factor;

export default function App() {
  const heroInnerRef = useRef(null);
  const progressBarRef = useRef(null);
  const showcaseTrackRef = useRef(null);
  const showcaseCardRef = useRef(null);
  const videoRef = useRef(null);

  const smoothScrollRef = useRef(0);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }

    // Reveal cards on mouse scroll
    const cardElements = Array.from(document.querySelectorAll(".reveal-card"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );

    cardElements.forEach((el) => observer.observe(el));

    // Smooth RAF scroll loop
    let rafId;
    let lastUiUpdate = 0;

    const updateFrame = (now) => {
      const targetY = window.scrollY || window.pageYOffset || 0;
      smoothScrollRef.current = lerp(smoothScrollRef.current, targetY, 0.11);
      const y = smoothScrollRef.current;

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pageProgress =
        docHeight > 0 ? Math.max(0, Math.min(1, y / docHeight)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(pageProgress * 100).toFixed(2)}%`;
      }

      // Hero smooth parallax + subtle opacity fade on scroll
      if (heroInnerRef.current) {
        const heroTranslateY = Math.min(140, y * 0.28);
        const heroScale = Math.max(0.94, 1 - y * 0.00018);
        const heroOpacity = Math.max(0.15, 1 - y / (window.innerHeight * 0.95));
        heroInnerRef.current.style.transform = `translate3d(0, ${heroTranslateY}px, 0) scale(${heroScale})`;
        heroInnerRef.current.style.opacity = `${heroOpacity}`;
      }

      // Sticky showcase progress & video scrubbing
      const track = showcaseTrackRef.current;
      if (track) {
        const rect = track.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable > 0) {
          const raw = -rect.top / scrollable;
          const localProgress = Math.max(0, Math.min(1, raw));

          if (showcaseCardRef.current) {
            const cardScale = 0.94 + localProgress * 0.06;
            showcaseCardRef.current.style.transform = `scale(${cardScale.toFixed(4)})`;
          }

          if (
            video &&
            video.readyState >= 2 &&
            video.duration &&
            Number.isFinite(video.duration)
          ) {
            const targetTime = localProgress * video.duration;
            const diff = targetTime - video.currentTime;
            if (Math.abs(diff) > 0.015) {
              video.currentTime += diff * 0.22;
            }
          }
        }
      }

      if (now - lastUiUpdate > 80) {
        setScrollPercent(Math.round(pageProgress * 100));
        lastUiUpdate = now;
      }

      rafId = requestAnimationFrame(updateFrame);
    };

    rafId = requestAnimationFrame(updateFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-fill" />
      </div>

      <header className="navbar">
        <div className="brand">ScrollMotion Studio</div>
        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#home">Home</a>
          <a href="#showcase">Showcase</a>
          <a href="#features">Features</a>
        </nav>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => scrollToSection("showcase")}
        >
          Scroll {scrollPercent}%
        </button>
      </header>

      <main>
        {/* 1. Animated Hero Home Section */}
        <section id="home" className="hero-section">
          <div ref={heroInnerRef} className="hero-inner">
            <span className="hero-badge">Mouse Scroll Interactive Home</span>
            <h1 className="hero-title">
              Smooth Scroll Animation For Your Modern Home Page
            </h1>
            <p className="hero-subtitle">
              Mouse wheel thi niche scroll karo—hero parallax, sticky motion video, ane
              card reveals badha smooth damping sathe chalashe.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollToSection("showcase")}
              >
                Explore Scroll Motion
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => scrollToSection("features")}
              >
                View Highlights
              </button>
            </div>
          </div>
        </section>

        {/* 2. Sticky Scroll Motion Showcase */}
        <section id="showcase" ref={showcaseTrackRef} className="sticky-showcase-track">
          <div className="sticky-showcase-stage">
            <div ref={showcaseCardRef} className="showcase-card">
              <video
                ref={videoRef}
                src={VIDEO_SRC}
                muted
                playsInline
                preload="auto"
              />
            </div>

            <div className="showcase-hud">
              <div>
                <strong>Interactive Scroll Stage</strong>
                <span> — Scroll up/down to scrub &amp; scale</span>
              </div>
              <span>Page Scroll: {scrollPercent}%</span>
            </div>
          </div>
        </section>

        {/* 3. Scroll Reveal Cards Section */}
        <section id="features" className="features-section">
          <div className="section-header">
            <h2>Why Mouse Scroll Feels Smooth</h2>
            <p>
              Tamara home page ma aa cards ane sections ne tame tamara product, services,
              ke portfolio data sathe easily customize kari shako cho.
            </p>
          </div>

          <div className="cards-grid">
            {HOME_FEATURES.map((item) => (
              <article key={item.step} className="reveal-card">
                <div className="card-step">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>ScrollMotion Studio · Built with React &amp; Smooth Scroll Interpolation</p>
      </footer>
    </>
  );
}