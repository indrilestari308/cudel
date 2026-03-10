import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

interface FloatingHeart {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    // Generate a fixed number of hearts on mount to avoid hydration mismatch
    const initialHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // 0 to 100 vw
      size: Math.random() * 20 + 10, // 10px to 30px
      duration: Math.random() * 5 + 5, // 5s to 10s
      delay: Math.random() * 5, // 0s to 5s delay
    }));
    setHearts(initialHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ 
            y: "110vh", 
            x: `${heart.x}vw`,
            opacity: 0,
            scale: 0
          }}
          animate={{ 
            y: "-10vh",
            opacity: [0, 0.5, 0.5, 0],
            scale: [0, 1, 1, 0.5],
            rotate: [0, -20, 20, -10, 10, 0]
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute text-primary/30"
          style={{ left: `${heart.x}vw` }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}
