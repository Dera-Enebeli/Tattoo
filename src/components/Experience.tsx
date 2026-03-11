import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const skills = [
  { name: 'Tattoo', percentage: 95 },
  { name: 'Piercing', percentage: 85 },
  { name: 'Custom Design', percentage: 90 },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="/images/2026_03_11_10_54_IMG_8588.JPG"
              alt="Tattoo Machine"
              className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
            />
          </motion.div>

          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
              ALWAYS PROVIDE
            </h2>
            <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-accent">
              SATISFACTORY WORK
            </p>
            <p className="text-text-secondary mb-8 sm:mb-10">
              Our artists are committed to delivering exceptional quality and 
              ensuring every client leaves satisfied with their artwork.
            </p>

            <div className="space-y-4 sm:space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1.5 sm:mb-2">
                    <span className="font-heading text-base sm:text-lg">{skill.name}</span>
                    <span className="text-accent text-sm sm:text-base">{skill.percentage}%</span>
                  </div>
                  <div className="h-1.5 sm:h-2 bg-bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.percentage}%` } : { width: 0 }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      className="h-full bg-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
