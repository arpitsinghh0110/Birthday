import { motion } from "framer-motion";
import { Camera } from "lucide-react";

import bhai1 from "@/assets/bhai-1.jpg";
import bhai2 from "@/assets/bhai-2.jpg";
import bhai3 from "@/assets/bhai-3.jpg";
import bhai4 from "@/assets/bhai-4.jpg";
import bhai5 from "@/assets/bhai-5.jpg";
import bhai6 from "@/assets/bhai-6.jpg";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: bhai1,
    alt: "Bhai with butterfly",
    caption: "Nature lover 🦋",
  },
  {
    id: 2,
    src: bhai2,
    alt: "Brothers together",
    caption: "Brothers forever ❤️",
  },
  {
    id: 3,
    src: bhai3,
    alt: "Looking sharp",
    caption: "Always stylish 🔥",
  },
  {
    id: 4,
    src: bhai4,
    alt: "Candid moment",
    caption: "That genuine smile 😊",
  },
  {
    id: 5,
    src: bhai5,
    alt: "Temple visit",
    caption: "Blessed vibes 🙏",
  },
  {
    id: 6,
    src: bhai6,
    alt: "At the temple",
    caption: "Spiritual soul ✨",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const Gallery = () => {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Camera className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Photo Gallery</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            My Brother
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {galleryImages.map((image) => (
            <motion.figure
              key={image.id}
              className="group relative overflow-hidden rounded-2xl bg-card card-glow cursor-pointer"
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Caption */}
              <figcaption className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-primary-foreground font-medium text-center">
                  {image.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
