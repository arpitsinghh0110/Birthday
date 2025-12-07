import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export const MessageCard = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="relative bg-card rounded-3xl p-8 md:p-12 card-glow overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative corner elements */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-primary/30 rounded-tl-xl" />
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary/30 rounded-tr-xl" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-primary/30 rounded-bl-xl" />
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-primary/30 rounded-br-xl" />
          
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
          
          <div className="relative z-10">
            <motion.div
              className="flex justify-center mb-6"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, type: "spring" }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="w-8 h-8 text-primary fill-primary" />
              </div>
            </motion.div>
            
            <motion.h2
              className="font-display text-3xl md:text-4xl text-center mb-8 text-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              A Special Message For You
            </motion.h2>
            
            <motion.div
              className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <p className="text-center font-medium text-foreground">
                Bhai,
              </p>
              
              <p>
                You've always been more than just a brother to me.
                You were my guide when I felt lost, my strength when I felt weak,
                and the person who never let me give up on myself — even when I wanted to.
              </p>
              
              <p>
                I know I haven't said this enough, but I am who I am today because of you.
                Through every struggle, every failure, every anxious night,
                you were there — silently supporting me, believing in me, and lifting me up.
              </p>
              
              <p>
                Today, on your birthday, I want you to know how deeply I appreciate you.
                I wish you endless happiness, success in everything you do,
                and all the love and joy the world has to offer.
              </p>
              
              <p>
                Thank you for being my brother, my mentor, and my hero.
                I love you more than words can ever express. ❤️
              </p>
              
              <p className="font-script text-2xl text-primary pt-4 text-right">
                — Arpit
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
