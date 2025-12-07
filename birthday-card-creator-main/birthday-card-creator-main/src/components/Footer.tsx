import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 bg-card border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/30" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-5 h-5 text-primary fill-primary" />
            </motion.div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/30" />
          </div>

          <p className="text-muted-foreground text-sm mb-2">
            Made with{" "}
            <motion.span
              className="inline-block text-primary"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ❤️
            </motion.span>{" "}
            by <span className="font-semibold text-foreground">Arpit</span>
          </p>
          
          <p className="text-muted-foreground/60 text-xs">
            {currentYear} • Happy Birthday, Bhai! 🎂
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
