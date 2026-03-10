import { motion } from "framer-motion";
import { Music } from "lucide-react";

export function AudioWithLyrics() {
  const lyrics = [
    {
      en: "Say you want the moon",
      id: "Katakanlah kau menginginkan bulan",
    },
    {
      en: "Watch me learn to fly",
      id: "Lihat aku belajar terbang",
    },
    {
      en: "Ain't no mountain you could point to",
      id: "Tidak ada gunung yang bisa kau tunjuk",
    },
    {
      en: "I wouldn't climb",
      id: "Yang tak akan kupanjat",
    },
    {
      en: "It's crazy, but it's true",
      id: "Ini gila, tapi ini benar",
    },
    {
      en: "There's nothing I won't do",
      id: "Tidak ada yang tak akan kulakukan",
    },
    {
      en: "I'd risk it all for you",
      id: "Aku akan mempertaruhkan semuanya untukmu",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-primary/10 border-2 border-primary/20 max-w-2xl mx-auto"
    >
      {/* Header with Icon */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <Music className="text-primary w-6 h-6" />
        <h3 className="text-2xl font-display text-primary">
          Risk It All - Bruno Mars
        </h3>
      </div>

      {/* Audio Player */}
      <div className="mb-8">
        <audio
          controls
          className="w-full rounded-full accent-primary"
          controlsList="nodownload"
        >
          <source src="/risk-it-all.mpeg" type="audio/mpeg" />
          Browser kamu tidak support audio player
        </audio>
      </div>

      {/* Lyrics */}
      <div className="space-y-4">
        {lyrics.map((lyric, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="border-l-4 border-primary/40 pl-4 py-2"
          >
            <p className="text-foreground font-medium text-lg italic">
              "{lyric.en}"
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              {lyric.id}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Meaning/Message */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7 }}
        className="mt-8 p-4 bg-white/40 rounded-2xl border border-primary/20"
      >
        <p className="text-foreground text-sm leading-relaxed">
          <span className="font-semibold text-primary">Makna Lagu:</span> Lagu ini berbicara tentang kasih sayang yang sangat dalam.
          Sang penyayi siap melakukan apapun, bahkan hal-hal yang mustahil sekalipun, untuk orang yang dicintainya.
          Seperti bulan dan gunung, tidak ada batasan untuk pernyataan cinta yang tulus dan mendalam. 💕
        </p>
      </motion.div>
    </motion.div>
  );
}
