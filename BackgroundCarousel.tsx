import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ArtisanPhoto {
  id: string;
  name: string;
  photo: string;
}

interface BackgroundCarouselProps {
  artisans: ArtisanPhoto[];
}

const BackgroundCarousel = ({ artisans }: BackgroundCarouselProps) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % artisans.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [artisans.length]);

  return (
    <>
      {/* Background carousel */}
      <div className="absolute inset-0 overflow-hidden">
        {artisans.map((artisan, index) => (
          <motion.div
            key={artisan.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === current ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img
              src={artisan.photo}
              alt={artisan.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>

      {/* Dots indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2"
      >
        {artisans.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current
                ? "bg-primary w-8"
                : "bg-warm-200/40 w-2 hover:bg-warm-200/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </motion.div>
    </>
  );
};

export default BackgroundCarousel;
