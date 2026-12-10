import { useEffect, useRef, useState } from "react";

const VIDEO_SRC =
  "https://cdn.dribbble.com/userupload/17956621/file/large-ce884bb47d10a75b9a451db4b6b95494.mp4";
// Jo local file vaparvi hoy to public/scroll-reel.mp4 mukine "/scroll-reel.mp4" lakho

const CHAPTERS = [
  {
    max: 0.34,
    title: "01 · Motion Opening",
    subtitle: "Niche scroll karo ane video motion ne frame-by-frame scrub thavta juo.",
  },
  {
    max: 0.68,
    title: "02 · Core Transition",
    subtitle: "Scroll depth sathe visual flow ane state badlai rahya che.",
  },
  {
    max: 1.01,
    title: "03 · Final Frame",
    subtitle: "Animation puru thay tyare niche na section par jao.",
  },
];

export default function App() {
  const trackRef = useRef(null);
  const videoRef = useRef(null);
  const rafRef = useRef(null);
  const targetTimeRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    const track = trackRef.current;
    if (!video || !track) return;

    const updateFromScroll = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);

      if (video.duration && Number.isFinite(video.duration)) {
        targetTimeRef.current = clamped * video.duration;
      }
    };

    const animate = () => {
      if (video.readyState >= 2 && video.duration) {
        const diff = targetTimeRef.current - video.currentTime;
        if (Math.abs(diff) > 0.012) {
          video.currentTime += diff * 0.22;
        }
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    const handleLoadedMetadata = () => {
      video.pause();
      setDuration(video.duration || 0);
      updateFromScroll();
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  const activeChapter =
    CHAPTERS.find((item) => progress <= item.max) || CHAPTERS[CHAPTERS.length - 1];

  const scrollToProgress = (targetRatio) => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = track.offsetTop;
    const scrollable = track.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: trackTop + scrollable * targetRatio,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="top-progress-wrap" aria-hidden="true">
        <div
          className="top-progress-bar"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <main>
        <section ref={trackRef} className="scroll-track">
          <div className="sticky-stage">
            <div className="video-frame">
              <video
                ref={videoRef}
                src={VIDEO_SRC}
                muted
                playsInline
                preload="auto"
              />
            </div>

            <div className="hud-bar">
              <div className="chapter-info">
                <h1>{activeChapter.title}</h1>
                <p>{activeChapter.subtitle}</p>
              </div>

              <div className="hud-actions">
                <span className="percent-pill">
                  {Math.round(progress * 100)}%
                  {duration > 0 ? ` · ${(progress * duration).toFixed(1)}s` : ""}
                </span>
                <button
                  type="button"
                  className="btn"
                  onClick={() => scrollToProgress(0)}
                >
                  Start
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => scrollToProgress(1)}
                >
                  End
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="next-section" className="after-section">
          <div className="after-card">
            <h2>Scrolling Video Animation Complete</h2>
            <p>
              Aa section ma tame tamara product features, portfolio showcase, ke contact form
              muki ne puri website taiyar kari shako cho.
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => scrollToProgress(0)}
            >
              Back to Top Animation
            </button>
          </div>
        </section>
      </main>
    </>
  );
}