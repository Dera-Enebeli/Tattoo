import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 1250, suffix: '+', label: 'Satisfied Clients' },
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 750, suffix: '+', label: 'Tattoo Designs' },
  { value: 45, suffix: '+', label: 'Awards' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    return springValue.on('change', (latest) => {
      setDisplayValue(Math.floor(latest));
    });
  }, [springValue]);

  return <span ref={ref}>{displayValue}{suffix}</span>;
}

export default function Statistics() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-accent mb-1 sm:mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-text-secondary uppercase tracking-wider text-xs sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
