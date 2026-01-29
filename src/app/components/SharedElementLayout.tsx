import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function SharedElementLayout() {
  const [activeSection, setActiveSection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Transform values for FUTURE text
  const futureScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.6, 0.4]);
  const futureY = useTransform(scrollYProgress, [0, 0.5, 1], [0, -200, -400]);
  const futureOpacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [1, 0.8, 0.3, 0.5, 0.6]);

  // Scroll to section
  const scrollToSection = (section: number) => {
    const element = document.getElementById(`section-${section}`);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      if (scrollPosition < windowHeight * 0.5) {
        setActiveSection(0);
      } else {
        setActiveSection(1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Section 1 - Hero (White) */}
      <section
        id="section-0"
        className="min-h-screen bg-white relative overflow-hidden flex items-center justify-center"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {/* Subtle geometric pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="1" fill="#151515" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center space-y-8">
            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="space-y-4"
            >
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-black leading-none tracking-tight">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-[#151515]"
                >
                  LEARN THE
                </motion.div>

                {/* Shared FUTURE element */}
                <motion.div
                  className="relative inline-block my-2"
                  style={{
                    scale: futureScale,
                    y: futureY,
                  }}
                >
                  <motion.span
                    className="text-[#ECC440] font-black relative"
                    style={{ opacity: futureOpacity }}
                  >
                    FUTURE
                  </motion.span>
                  {/* Gold underline */}
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-2 bg-[#ECC440]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-[#151515]"
                >
                  WAY
                </motion.div>
              </h1>
            </motion.div>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-[#C8C8C8] text-xl md:text-2xl max-w-2xl mx-auto font-light"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Where we are shaping the future of learning today
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <motion.button
                className="px-12 py-5 bg-[#ECC440] text-[#151515] font-bold text-lg rounded-none hover:bg-[#d4ad30] transition-all shadow-lg"
                style={{ fontFamily: "'Inter', sans-serif" }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 20px 40px rgba(236, 196, 64, 0.3)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                GET STARTED
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          onClick={() => scrollToSection(1)}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.2 }}
        >
          <ChevronDown className="w-8 h-8 text-[#ECC440]" />
        </motion.button>
      </section>

      {/* Section 2 - Vision (Black) */}
      <section
        id="section-1"
        className="min-h-screen bg-[#151515] relative overflow-hidden flex items-center justify-center"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {/* Geometric pattern background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="hexagons-luxury"
                x="0"
                y="0"
                width="100"
                height="87"
                patternUnits="userSpaceOnUse"
              >
                <polygon
                  points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25"
                  fill="none"
                  stroke="#ECC440"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hexagons-luxury)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center space-y-12">
            {/* Background FUTURE text */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              initial={{ opacity: 0, scale: 2 }}
              whileInView={{ opacity: 0.08, scale: 1.5 }}
              transition={{ duration: 1.5 }}
              viewport={{ once: false }}
            >
              <h2
                className="text-[#ECC440] font-black whitespace-nowrap"
                style={{
                  fontSize: 'clamp(8rem, 20vw, 20rem)',
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                FUTURE
              </h2>
            </motion.div>

            {/* Main heading */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: false }}
            >
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
                LEARN THE BASICS
                <br />
                IN A{' '}
                <span className="text-[#ECC440] relative">
                  MODERN WAY
                  <motion.div
                    className="absolute -bottom-1 left-0 h-1 bg-[#ECC440]"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    viewport={{ once: false }}
                  />
                </span>
              </h2>
            </motion.div>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              viewport={{ once: false }}
              className="text-[#C8C8C8] text-xl md:text-2xl max-w-3xl mx-auto font-light tracking-wide"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              USING ADVANCED TECHNOLOGIES AND INNOVATIVE TEACHING METHODS
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              viewport={{ once: false }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                className="px-12 py-5 bg-[#ECC440] text-[#151515] font-bold text-lg rounded-none hover:bg-[#d4ad30] transition-all shadow-lg"
                style={{ fontFamily: "'Inter', sans-serif" }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 20px 40px rgba(236, 196, 64, 0.3)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                EXPLORE PROGRAMS
              </motion.button>

              <motion.button
                className="px-12 py-5 bg-transparent border-2 border-white text-white font-bold text-lg rounded-none hover:bg-white hover:text-[#151515] transition-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                LEARN MORE
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Back to top button */}
        <motion.button
          onClick={() => scrollToSection(0)}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.2 }}
        >
          <ChevronDown className="w-8 h-8 text-[#ECC440] rotate-180" />
        </motion.button>
      </section>
    </div>
  );
}
