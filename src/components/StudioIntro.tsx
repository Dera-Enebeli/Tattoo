import { motion } from 'framer-motion';

const workingHours = [
  { day: 'Monday', hours: '09 - 18' },
  { day: 'Tuesday', hours: '09 - 18' },
  { day: 'Friday', hours: '09 - 18' },
  { day: 'Weekend', hours: '10 - 20' },
];

export default function StudioIntro() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8">
              WE ARE THE COOLEST <span className="text-accent">TATTOO STUDIO</span>
            </h2>

            <div className="space-y-5 sm:space-y-6 mb-6 sm:mb-8">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 border border-accent flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 sm:w-6 h-5 sm:h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading text-lg sm:text-xl mb-1">Professional Equipment</h3>
                  <p className="text-text-secondary text-sm">State-of-the-art tattoo machines and sterile equipment</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 border border-accent flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 sm:w-6 h-5 sm:h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading text-lg sm:text-xl mb-1">Hygienic Environment</h3>
                  <p className="text-text-secondary text-sm">Spotless studio meeting all health standards</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 border border-accent flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 sm:w-6 h-5 sm:h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading text-lg sm:text-xl mb-1">Experienced Artists</h3>
                  <p className="text-text-secondary text-sm">Years of expertise creating stunning tattoos</p>
                </div>
              </div>
            </div>

            <a
              href="#about"
              className="inline-flex items-center gap-2 text-accent uppercase tracking-wider text-sm hover:text-white transition-colors"
            >
              Read More
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="/images/2026_03_11_10_49_IMG_8580.JPG"
              alt="Tattoo Artist"
              className="w-full h-[400px] sm:h-[500px] lg:h-[600px] object-cover"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-background/90 p-4 sm:p-6 backdrop-blur-sm">
              <h3 className="font-heading text-lg sm:text-xl mb-3 sm:mb-4 text-center">Working Hours</h3>
              <div className="space-y-1.5 sm:space-y-2">
                {workingHours.map((item) => (
                  <div key={item.day} className="flex justify-between text-sm">
                    <span className="text-text-secondary">{item.day}</span>
                    <span className="text-text-primary">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
