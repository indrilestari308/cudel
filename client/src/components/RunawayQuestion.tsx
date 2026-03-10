import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, HeartCrack } from "lucide-react";
import confetti from "canvas-confetti";

export function RunawayQuestion() {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isLoved, setIsLoved] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNoHover = () => {
    setIsHovering(true);
    if (!containerRef.current) return;

    // Calculate a random position that keeps the button reasonably within the container area
    const range = 150;
    const randomX = (Math.random() - 0.5) * range;
    const randomY = (Math.random() - 0.5) * range;

    setNoPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    setIsLoved(true);

    // Fire cute confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ff69b4", "#ffb6c1", "#ff1493"],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ff69b4", "#ffb6c1", "#ff1493"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  if (isLoved) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-primary/10 border-2 border-primary/20 text-center max-w-md w-full mx-auto"
      >
        <div className="flex justify-center mb-4">
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <Heart size={64} className="text-primary fill-primary" />
          </motion.div>
        </div>
        <h2 className="text-3xl font-display text-primary mb-2">
          yeayy huhuhuh anjay!{" "}
        </h2>
        <p className="text-lg font-body text-foreground">
          akupun always sayanggg sama kamuu! ❤️
        </p>
      </motion.div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-primary/10 border-2 border-primary/20 text-center max-w-md w-full mx-auto relative z-10"
    >
      <div className="flex justify-center mb-4">
        <Heart size={48} className="text-primary" />
      </div>
      <h2 className="text-3xl font-display text-primary mb-8">
        kamu sayang akuu gaaaa sayangggggg🤬😡?
      </h2>

      <div className="flex justify-center gap-6 items-center relative h-16">
        <button
          onClick={handleYesClick}
          className="px-8 py-3 rounded-full font-bold text-lg bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:scale-105 transition-all duration-300 z-20 flex items-center gap-2"
        >
          iya, sayangggg! <Heart size={20} className="fill-white" />
        </button>

        <motion.button
          animate={{ x: noPosition.x, y: noPosition.y }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onMouseEnter={handleNoHover}
          onClick={handleNoHover} // For mobile taps
          className={`absolute right-4 px-8 py-3 rounded-full font-bold text-lg bg-muted text-muted-foreground border-2 border-transparent hover:border-destructive hover:text-destructive hover:bg-destructive/10 transition-colors z-10 flex items-center gap-2`}
        >
          ngga <HeartCrack size={20} />
        </motion.button>
      </div>

      {isHovering && (
        <p className="text-sm text-primary/60 mt-6 animate-pulse">
          (mampus ga bisa di klik tu kata ngga nya hhahha)
        </p>
      )}
    </div>
  );
}
