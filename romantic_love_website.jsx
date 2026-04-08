import React, { useEffect, useMemo, useState } from "react";
import bgVideo from "./video.mp4";
import { Heart, Sparkles, Play } from "lucide-react";
import { motion } from "framer-motion";

const FloatingHearts = () => {
  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        duration: 8 + Math.random() * 8,
        delay: Math.random() * 6,
        size: 14 + Math.random() * 24,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-[-40px] text-white/35"
          style={{ left: heart.left }}
          initial={{ y: 0, opacity: 0, scale: 0.6 }}
          animate={{ y: -900, opacity: [0, 0.9, 0], scale: [0.6, 1, 1.15] }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          <Heart style={{ width: heart.size, height: heart.size }} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

const loveNotes = [
  "Cảm ơn em đã đến và làm mọi ngày của anh dịu dàng hơn.",
  "Ở cạnh em, những điều bình thường cũng trở nên đặc biệt.",
  "Anh không hứa hoàn hảo, nhưng anh hứa sẽ luôn chân thành với em.",
  "Mỗi lần nghĩ đến tương lai, anh đều mong trong đó có em.",
];

export default function App() {
  const [showOverlay, setShowOverlay] = useState(true);
  const [activeNote, setActiveNote] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveNote((prev) => (prev + 1) % loveNotes.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-white overflow-hidden">
      <section className="relative min-h-screen flex items-center justify-center px-6 py-12">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          src={bgVideo}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/55 to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%),radial-gradient(circle_at_bottom,rgba(255,182,193,0.12),transparent_30%)]" />
        <FloatingHearts />

        {showOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-sm px-6"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowOverlay(false)}
              className="group rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm md:text-base font-medium tracking-wide text-white shadow-2xl backdrop-blur-md"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-900">
                  <Play className="h-4 w-4 fill-current" />
                </span>
                Bấm vào đây, anh có điều muốn nói
              </span>
            </motion.button>
          </motion.div>
        )}

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur-md">
              <Sparkles className="h-4 w-4" />
              Gửi đến người con gái anh thương
            </div>

            <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl md:leading-[1.1]">
              Anh yêu em,
              <span className="block text-white/80">theo cách nhẹ nhàng nhưng là thật lòng nhất.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 md:text-lg">
              Không cần quá nhiều điều phô trương, anh chỉ muốn em biết rằng từ những khoảnh khắc nhỏ nhất,
              em luôn là người khiến trái tim anh bình yên và rung động cùng một lúc.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur-md">
                Luôn nghĩ về em
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur-md">
                Dịu dàng vừa đủ
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur-md">
                Thật lòng mỗi ngày
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="rounded-[32px] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-white/45">For my love</p>
                <h2 className="mt-2 text-2xl font-medium text-white">Điều anh muốn nói</h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                <Heart className="h-6 w-6" fill="currentColor" />
              </div>
            </div>

            <motion.div
              key={activeNote}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mt-6 rounded-[28px] bg-black/25 p-5"
            >
              <p className="text-lg leading-8 text-white/90">“{loveNotes[activeNote]}”</p>
            </motion.div>

            <div className="mt-6 space-y-4 text-white/75">
              <p>
                Anh thích cách em xuất hiện trong cuộc sống anh rất tự nhiên, nhưng lại khiến mọi thứ trở nên ấm áp hơn nhiều.
              </p>
              <p>
                Dù hôm nay, ngày mai hay những ngày rất lâu sau nữa, anh vẫn muốn là người nắm tay em đi qua những điều giản dị nhất.
              </p>
            </div>

            <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-white/45">Lời nhắn cuối</p>
              <p className="mt-3 text-xl font-medium leading-8 text-white">
                Em không cần phải hoàn hảo để được yêu.
                <span className="block text-white/80">Chỉ cần là em, vậy là đủ với anh rồi.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
