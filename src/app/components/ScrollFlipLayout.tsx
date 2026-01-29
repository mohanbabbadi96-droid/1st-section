import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, Search } from 'lucide-react';
import hourglassImage from '../../assets/ed471010d7c9cf0c618ef7d23f549c5edd49e1d8.png';

export function ScrollFlipLayout() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hourglassRef = useRef<HTMLDivElement>(null);

  // Track scroll progress through the entire page
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Map scroll progress to 2D rotation (90° → 135° → 180° → 270°)
  const rotate = useTransform(scrollYProgress, [0, 0.25, 0.5, 1], [90, 135, 180, 270]);

  // Keep the hourglass position fixed - no vertical movement
  const hourglassY = useTransform(scrollYProgress, [0, 0.5, 1], ['0vh', '0vh', '0vh']);

  // Fade out MORE in section 2 - blend into background
  const hourglassOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55, 0.75, 1], [1, 0.9, 0.4, 0.15, 0.08]);

  // Scale bigger during section 2
  const hourglassScale = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [1, 1.1, 1.25, 1.3]);

  // Blur effect during transition - more blur at the end
  const hourglassBlur = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.7, 1], [0, 3, 2, 5, 8]);

  return (
    <div ref={containerRef} className="relative bg-white">
      {/* Fixed Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-10 h-10 bg-black rounded-sm flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L2 7V17L12 22L22 17V7L12 2Z"
                    fill="#ECC440"
                    stroke="#151515"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <span
                className="text-xl font-bold text-[#151515]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Hyntrixx
              </span>
            </motion.div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1 px-5 py-2.5 bg-[#ECC440] hover:bg-[#d4ad30] rounded-md font-semibold text-[#151515] transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Explore Programs
                <ChevronDown className="w-4 h-4" />
              </motion.button>

              {['Career Support', 'Success Stories', 'Enterprise', 'For Recruiters'].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-[#151515] hover:text-[#ECC440] font-medium transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item}
                  </a>
                )
              )}

              <button
                className="flex items-center gap-1 text-[#151515] hover:text-[#ECC440] font-medium transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                More
                <ChevronDown className="w-4 h-4" />
              </button>
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 hover:bg-gray-100 rounded-md"
              >
                <Search className="w-5 h-5 text-[#151515]" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-2.5 bg-[#ECC440] hover:bg-[#d4ad30] rounded-full font-bold text-[#151515] transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                LOGIN
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* SECTION 1 - Hero (Light) */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
        {/* Subtle dot pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1.5" fill="#151515" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[700px]">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <h1
                  className="text-7xl md:text-8xl lg:text-9xl font-black leading-none tracking-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  <div className="text-[#151515]">LEARN</div>
                  <div>
                    <span className="text-[#151515]">THE </span>
                    <span className="text-[#ECC440]">FUTURE</span>
                  </div>
                  <div className="text-[#151515]">WAY</div>
                </h1>
              </motion.div>

              {/* Supporting text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-[#151515] text-lg max-w-lg leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Welcome to Hyntrixx, where we are shaping the future of learning today. Our mission
                is to empower individuals to reach their full potential and achieve their
                educational goals.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 20px 40px rgba(236, 196, 64, 0.3)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-[#ECC440] hover:bg-[#d4ad30] rounded-md font-bold text-[#151515] transition-all shadow-lg flex items-center gap-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  TRY FOR FREE
                  <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent border-2 border-[#151515] hover:bg-[#151515] hover:text-white rounded-md font-bold text-[#151515] transition-all"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Explore Programs
                </motion.button>
              </motion.div>
            </div>

            {/* Right side - Static placeholder for layout */}
            <div className="relative h-[700px]" />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-[#ECC440]" />
        </motion.div>
      </section>

      {/* SECTION 2 - Vision (Dark) */}
      <section className="relative min-h-screen bg-[#151515] flex items-center justify-center overflow-hidden">
        {/* Hexagonal pattern background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="hexagons-dark"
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
            <rect width="100%" height="100%" fill="url(#hexagons-dark)" />
          </svg>
        </div>

        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="absolute top-12 left-6 md:left-12 z-20"
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-white hover:text-[#ECC440] transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <span className="font-semibold tracking-wider">OUR VISION</span>
            <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
          </button>
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="text-center space-y-12">
            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <h2
                className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                LEARN THE BASICS
                <br />
                IN A <span className="text-[#ECC440]">MODERN WAY</span>
              </h2>
            </motion.div>

            {/* Supporting text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: false, amount: 0.3 }}
              className="text-[#C8C8C8] text-xl md:text-2xl max-w-4xl mx-auto font-light tracking-wide leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              USING ADVANCED TECHNOLOGIES AND INNOVATIVE TEACHING METHODS
            </motion.p>
          </div>
        </div>
      </section>

      {/* FLOATING HOURGLASS - Fixed position with scroll-based 2D rotation */}
      <motion.div
        ref={hourglassRef}
        className="fixed top-[15%] right-[8%] z-30 pointer-events-none"
        style={{
          y: hourglassY,
          opacity: hourglassOpacity,
          scale: hourglassScale,
          rotate: rotate,
        }}
      >
        <motion.div
          style={{
            filter: useTransform(hourglassBlur, (value) => `blur(${value}px)`),
          }}
        >
          <motion.img
            src={hourglassImage}
            alt="Future of Learning"
            className="w-[550px] h-auto object-contain"
            style={{
              filter:
                'drop-shadow(0 25px 70px rgba(236, 196, 64, 0.2)) drop-shadow(0 15px 40px rgba(0, 0, 0, 0.15))',
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}