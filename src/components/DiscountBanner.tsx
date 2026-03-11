import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function DiscountBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section ref={ref} className="relative py-20 sm:py-24 lg:py-32 overflow-hidden">
      <motion.div
        style={{
          y,
          backgroundImage: `url('/images/2026_03_11_10_54_IMG_8587.JPG')`,
        }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl sm:text-5xl md:text-7xl font-bold mb-3 sm:mb-4">
            GET 15% DISCOUNT
          </h2>
          <p className="text-text-secondary text-base sm:text-xl mb-6 sm:mb-8">
            FOR YOUR FIRST TATTOO
          </p>
          <a
            href="#contact"
            className="inline-block px-8 sm:px-10 py-3 sm:py-4 bg-accent text-background font-semibold uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 text-sm sm:text-base"
          >
            Book An Appointment
          </a>
        </motion.div>
      </div>
    </section>
  );
}
