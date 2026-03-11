import { motion } from 'framer-motion';

const services = [
  {
    id: 1,
    title: 'Tattoo Design',
    image: '/images/2026_03_11_10_49_IMG_8581.JPG',
  },
  {
    id: 2,
    title: 'Realistic Tattoo',
    image: '/images/2026_03_11_10_50_IMG_8582.JPG',
  },
  {
    id: 3,
    title: 'Tribal Tattoo',
    image: '/images/2026_03_11_10_51_IMG_8583.JPG',
  },
  {
    id: 4,
    title: 'Handpoke Tattoo',
    image: '/images/2026_03_11_10_52_IMG_8584.JPG',
  },
  {
    id: 5,
    title: 'Piercing',
    image: '/images/2026_03_11_10_52_IMG_8585.JPG',
  },
  {
    id: 6,
    title: 'Tattoo Removal',
    image: '/images/2026_03_11_10_53_IMG_8586.JPG',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            WHAT WE DO
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-accent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden cursor-pointer"
            >
              <div className="aspect-square">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-2">
                <h3 className="font-heading text-sm sm:text-lg md:text-xl mb-1 sm:mb-2 text-center">{service.title}</h3>
                <a
                  href="#contact"
                  className="text-accent uppercase tracking-wider text-[10px] sm:text-xs hover:text-white transition-colors"
                >
                  Read More
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
