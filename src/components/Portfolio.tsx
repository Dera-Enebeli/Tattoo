import { motion } from 'framer-motion';

const portfolioImages = [
  { src: '/images/2026_03_11_10_56_IMG_8589.JPG', alt: 'Tattoo 1', size: 'large' },
  { src: '/images/2026_03_11_10_49_IMG_8580.JPG', alt: 'Tattoo 2', size: 'small' },
  { src: '/images/2026_03_11_10_50_IMG_8582.JPG', alt: 'Tattoo 3', size: 'small' },
  { src: '/images/2026_03_11_10_51_IMG_8583.JPG', alt: 'Tattoo 4', size: 'large' },
  { src: '/images/2026_03_11_10_52_IMG_8584.JPG', alt: 'Tattoo 5', size: 'small' },
  { src: '/images/2026_03_11_10_53_IMG_8586.JPG', alt: 'Tattoo 6', size: 'small' },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            AMAZING ARTWORK
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-accent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
          {portfolioImages.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group overflow-hidden cursor-pointer ${
                item.size === 'large' ? 'sm:col-span-2 sm:row-span-2' : ''
              } ${index === 0 ? 'col-span-2 row-span-2 sm:col-span-1 sm:row-span-1' : ''}`}
            >
              <div className="w-full h-[180px] sm:h-[250px] lg:h-[300px]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
