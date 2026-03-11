import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/2026_03_11_10_48_IMG_8579.JPG')`,
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 text-center px-4 sm:px-6">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider mb-3 sm:mb-4"
        >
          X3M_LINE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-text-secondary text-sm sm:text-lg md:text-xl tracking-widest uppercase mb-6 sm:mb-8"
        >
          Premium Tattoo Studio
        </motion.p>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="inline-block px-8 sm:px-10 py-3 sm:py-4 bg-accent text-background font-semibold uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 text-sm sm:text-base"
        >
          Book Session
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 sm:w-6 h-8 sm:h-10 border-2 border-text-secondary rounded-full flex justify-center pt-1 sm:pt-2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-1.5 sm:h-2 bg-text-secondary rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
