import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Play } from "lucide-react";

const notes = [
  "Cảm ơn em vì đã đến và làm mọi ngày của anh trở nên ấm áp hơn.",
  "Ở cạnh em, những điều bình thường cũng trở nên thật dịu dàng.",
  "Anh không hứa sẽ hoàn hảo, nhưng anh luôn muốn yêu em bằng tất cả sự chân thành.",
  "Nếu có một nơi gọi là bình yên, thì với anh, nơi đó luôn có em."
];

function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        duration: 9 + Math.random() * 6,
        delay: Math.random() * 4,
        size: 14 + Math.random() * 18
      })),
    []
  );

  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="heart-item"
          style={{ left: heart.left }}
          initial={{ y: 40, opacity: 0, scale: 0.7 }}
          animate={{ y: -900, opacity: [0, 0.7, 0], scale: [0.7, 1, 1.1] }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeOut"
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setNoteIndex((prev) => (prev + 1) % notes.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = async () => {
      try {
        await video.play();
      } catch (e) {
        // browser may block until user interacts
      }
    };

    tryPlay();
  }, []);

  const handleOpen = async () => {
    setOpened(true);
    const video = videoRef.current;
    if (!video) return;
    try {
      video.muted = true;
      await video.play();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <main className="page">
      <div className="video-wrap">
        <video
          ref={videoRef}
          className={`bg-video ${videoReady ? "is-ready" : ""}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          src="/video.mp4"
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          onError={() => setVideoError(true)}
        />
        <div className="video-fallback" />
        <div className="overlay" />
        <div className="overlay-soft" />
        <FloatingHearts />
      </div>

      <AnimatePresence>
        {!opened && (
          <motion.div
            className="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.button
              className="open-btn"
              onClick={handleOpen}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="open-btn__icon">
                <Play size={16} fill="currentColor" />
              </span>
              Mở lời nhắn của anh
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="hero">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="pill">
            <Sparkles size={16} />
            Gửi đến người anh thương
          </div>

          <h1>
            Anh yêu em,
            <span>một cách nhẹ nhàng, nhưng là thật lòng nhất.</span>
          </h1>

          <p className="lead">
            Anh không cần những lời quá phô trương. Anh chỉ muốn em biết rằng
            từ những khoảnh khắc rất nhỏ, em đã trở thành điều dịu dàng nhất
            trong cuộc sống của anh.
          </p>

          <div className="tag-row">
            <span className="tag">Thật lòng</span>
            <span className="tag">Ấm áp</span>
            <span className="tag">Chỉ dành cho em</span>
          </div>
        </motion.div>

        <motion.div
          className="message-card"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08 }}
        >
          <div className="card-top">
            <div>
              <p className="eyebrow">For my love</p>
              <h2>Điều anh muốn nói</h2>
            </div>
            <div className="icon-badge">
              <Heart size={22} fill="currentColor" />
            </div>
          </div>

          <motion.div
            key={noteIndex}
            className="quote-box"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            “{notes[noteIndex]}”
          </motion.div>

          <div className="paragraphs">
            <p>
              Anh thích cách em xuất hiện trong cuộc sống của anh rất tự nhiên,
              nhưng lại khiến mọi thứ trở nên sáng hơn và bình yên hơn.
            </p>
            <p>
              Có thể anh không phải người giỏi nói những điều hoa mỹ nhất,
              nhưng anh muốn em biết rằng anh luôn nghiêm túc với cảm xúc này.
            </p>
          </div>

          <div className="final-note">
            <p className="eyebrow">Lời nhắn cuối</p>
            <p className="final-note__text">
              Em không cần phải hoàn hảo để được yêu.
              <span>Chỉ cần là em, vậy là đủ với anh rồi.</span>
            </p>
          </div>

          {videoError && (
            <p className="video-error">
              Không tải được video. Hãy đặt đúng file tại public/video.mp4 rồi build lại.
            </p>
          )}
        </motion.div>
      </section>
    </main>
  );
}
