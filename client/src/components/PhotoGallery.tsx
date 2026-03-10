import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import cudel1 from "@assets/cudel1_1773136625924.jpeg";
import cudel2 from "@assets/cudel2_1773136625926.jpeg";

const photos = [
  { id: 1, src: cudel1, alt: "Foto manis 1" },
  { id: 2, src: cudel2, alt: "Foto manis 2" },
];

export function PhotoGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="max-w-2xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border-8 border-white/80"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={photos[currentIndex].id}
            src={photos[currentIndex].src}
            alt={photos[currentIndex].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-auto max-h-[500px] object-contain"
          />
        </AnimatePresence>

        {/* Navigation Buttons */}
        {photos.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-20"
              data-testid="gallery-prev"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-20"
              data-testid="gallery-next"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "bg-primary w-8"
                      : "bg-white/60 w-2 hover:bg-white"
                  }`}
                  data-testid={`gallery-dot-${idx}`}
                />
              ))}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
