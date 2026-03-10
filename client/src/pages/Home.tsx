import { useState } from "react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { RunawayQuestion } from "@/components/RunawayQuestion";
import { PhotoGallery } from "@/components/PhotoGallery";
import { AudioWithLyrics } from "@/components/AudioWithLyrics";
import { useLoveNotes, useCreateLoveNote } from "@/hooks/use-love-notes";
import { Heart, Send, Sparkles, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export default function Home() {
  const { data: notes, isLoading } = useLoveNotes();
  const createNote = useCreateLoveNote();
  const [newMessage, setNewMessage] = useState("");


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    createNote.mutate(
      { message: newMessage },
      {
        onSuccess: () => setNewMessage(""),
      },
    );
  };

  return (
    <div className="min-h-screen pb-24 px-4 overflow-x-hidden relative font-body selection:bg-primary/20">
      <FloatingHearts />

      {/* AUDIO */}
      <audio autoPlay loop>
        <source src="/lagu.mp3" type="audio/mpeg" />
      </audio>

      {/* Hero Section */}
      <section className="pt-20 pb-16 max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center justify-center p-3 bg-white/50 backdrop-blur-sm rounded-full mb-6 shadow-sm border border-white">
            <Sparkles className="text-primary w-5 h-5 mr-2" />
            <span className="text-primary font-semibold tracking-wide">
              Spesial untuk kamu
            </span>
            <Sparkles className="text-primary w-5 h-5 ml-2" />
          </div>

          <h1 className="text-5xl md:text-7xl font-display mb-6 text-foreground drop-shadow-sm">
            halawww, cayangkuuuuu! <span className="text-primary">♡</span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            aku buatin halaman kecil ini khusus buat kamu cudelll cantik. biar
            aku bisa liat di mana semua hal-hal lucu kumpul jadi satu.
          </p>
        </motion.div>
      </section>

      {/* Audio with Lyrics Section */}
      <section className="py-12 px-4 relative z-10">
        <AudioWithLyrics />
      </section>

      {/* Photo Gallery Section */}
      <section className="py-12 px-4 relative z-10">
        <PhotoGallery />
      </section>

      {/* Interactive Question Section */}
      <section className="py-12 relative z-20">
        <RunawayQuestion />
      </section>

      {/* Love Notes Section */}
      <section className="py-16 max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-display text-primary flex items-center justify-center gap-3">
            pesan buat aku
            <Heart className="fill-primary" size={32} />
          </h2>
          <p className="text-muted-foreground mt-2">
            tulisin sesuatu senggg, harus!
          </p>
        </div>

        {/* Add Note Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-white/70 backdrop-blur-sm p-6 rounded-3xl shadow-xl shadow-primary/5 border border-primary/10 mb-12"
        >
          <div className="relative">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="kalo ga tulis aku makan kamu..."
              className="w-full bg-white border-2 border-primary/20 rounded-2xl p-4 pr-16 min-h-[120px] focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 resize-none transition-all duration-300 text-foreground placeholder:text-muted-foreground"
              disabled={createNote.isPending}
            />
            <button
              type="submit"
              disabled={createNote.isPending || !newMessage.trim()}
              className="absolute bottom-4 right-4 p-3 bg-primary text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-105 hover:bg-accent disabled:opacity-50 disabled:hover:scale-100 transition-all duration-200"
            >
              {createNote.isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
        </motion.form>

        {/* Notes Grid */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          </div>
        ) : !notes?.length ? (
          <div className="text-center py-12 bg-white/40 rounded-3xl border border-dashed border-primary/20">
            <Heart className="w-12 h-12 text-primary/30 mx-auto mb-4" />
            <p className="text-foreground/60">
              belum ada pesan cinta. harus kamu yang isi! 🌸
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {notes.map((note, idx) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-3xl shadow-lg shadow-black/5 border border-primary/10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group"
              >
                <div className="absolute -top-3 -right-3 text-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform rotate-12">
                  ✨
                </div>
                <Heart className="absolute top-6 right-6 w-5 h-5 text-primary/20 fill-primary/10" />
                <p className="text-foreground font-medium text-lg leading-relaxed mb-6 pr-6 whitespace-pre-wrap">
                  "{note.message}"
                </p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-semibold">
                    {note.createdAt
                      ? format(new Date(note.createdAt), "d MMMM yyyy", {
                          locale: id,
                        })
                      : "Baru saja"}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
