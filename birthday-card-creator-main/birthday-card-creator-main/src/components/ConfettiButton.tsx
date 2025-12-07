import { useCallback } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export const ConfettiButton = () => {
  const handleConfetti = useCallback(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    const colors = ["#e07a5f", "#f2cc8f", "#c9184a", "#ffd700"];

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    // Initial burst
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
    });

    frame();
  }, []);

  return (
    <motion.button
      onClick={handleConfetti}
      className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-semibold text-lg rounded-full overflow-hidden transition-all duration-300 hover:scale-105"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{
        boxShadow: "0 0 30px hsl(10 75% 65% / 0.4)",
      }}
    >
      <span className="relative z-10 flex items-center gap-2">
        <Sparkles className="w-5 h-5" />
        Celebrate!
        <Sparkles className="w-5 h-5" />
      </span>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary"
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ opacity: 0.3 }}
      />
    </motion.button>
  );
};
