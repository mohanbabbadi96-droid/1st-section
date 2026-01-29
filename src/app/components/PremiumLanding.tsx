import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, Search } from 'lucide-react';
import { DraggableImage } from './DraggableImage';
import { DropZone } from './DropZone';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import hourglassImage from '../../assets/d7bafb3d6b749539cb9af649f7fd19b87fa398c0.png';

interface ImageItem {
  id: string;
  src: string;
  alt: string;
  x: number;
  y: number;
  size: number;
}

export function PremiumLanding() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Shared element transforms for FUTURE text
  const futureY = useTransform(scrollYProgress, [0, 0.5], [0, -300]);
  const futureScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.4]);
  const futureOpacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [1, 0.5, 0.1]);

  const [images, setImages] = useState<ImageItem[]>([
    {
      id: 'img-1',
      src: 'https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2OTQ3OTgwMXww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Professional 1',
      x: 12,
      y: 15,
      size: 70,
    },
    {
      id: 'img-2',
      src: 'https://images.unsplash.com/photo-1762522921456-cdfe882d36c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY5NDkwNzE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Professional 2',
      x: 85,
      y: 12,
      size: 70,
    },
    {
      id: 'img-3',
      src: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzY5NTAzMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Professional 3',
      x: 88,
      y: 70,
      size: 65,
    },
  ]);

  const handleUpdatePosition = (id: string, x: number, y: number) => {
    setImages((prev) => prev.map((img) => (img.id === id ? { ...img, x, y } : img)));
  };

  const handleUpdateImage = (id: string, newSrc: string) => {
    setImages((prev) => prev.map((img) => (img.id === id ? { ...img, src: newSrc } : img)));
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const scrollToVision = () => {
    document.getElementById('vision-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div ref={containerRef} className="relative bg-white">
        {/* Header / Navigation */}
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200"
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

        {/* Section 1 - Hero */}
        <DropZone className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          {/* Hexagonal background pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="hexagons-white"
                  x="0"
                  y="0"
                  width="100"
                  height="87"
                  patternUnits="userSpaceOnUse"
                >
                  <polygon
                    points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25"
                    fill="none"
                    stroke="#C8C8C8"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons-white)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[700px]">
              {/* Left Content */}
              <div className="space-y-8 relative z-20">
                {/* Headline */}
                <div className="space-y-2">
                  <motion.h1
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-7xl md:text-8xl lg:text-9xl font-black leading-none tracking-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    <div className="text-[#151515]">LEARN</div>
                  </motion.h1>

                  {/* Shared FUTURE Element */}
                  <motion.div
                    className="relative inline-block"
                    style={{
                      y: futureY,
                      scale: futureScale,
                    }}
                  >
                    <motion.h1
                      className="text-7xl md:text-8xl lg:text-9xl font-black leading-none tracking-tight"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        opacity: futureOpacity,
                      }}
                    >
                      <span className="text-[#151515]">THE </span>
                      <span className="text-[#ECC440]">FUTURE</span>
                    </motion.h1>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-7xl md:text-8xl lg:text-9xl font-black leading-none tracking-tight text-[#151515]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    WAY
                  </motion.h1>
                </div>

                {/* Supporting text */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="text-[#151515] text-lg max-w-lg leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Welcome to Hyntrixx, where we are shaping the future of learning today. Our
                  mission is to empower individuals full potential and achieve their educational
                  goal.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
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

              {/* Right Content - Visual Element */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="relative h-[700px]"
              >
                {/* Main hourglass image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.img
                    src={hourglassImage}
                    alt="Future of Learning"
                    className="w-full max-w-lg h-auto object-contain drop-shadow-2xl"
                    animate={{
                      y: [0, -15, 0],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>

                {/* Draggable profile images */}
                {images.map((image) => (
                  <DraggableImage
                    key={image.id}
                    id={image.id}
                    src={image.src}
                    alt={image.alt}
                    initialX={image.x}
                    initialY={image.y}
                    size={image.size}
                    onUpdatePosition={handleUpdatePosition}
                    onUpdateImage={handleUpdateImage}
                    onRemove={handleRemoveImage}
                  />
                ))}

                {/* Decorative elements */}
                <motion.div
                  className="absolute top-20 right-20"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <svg width="80" height="80" viewBox="0 0 80 80" className="opacity-20">
                    <path
                      d="M40 0 L80 40 L40 80 L0 40 Z"
                      fill="none"
                      stroke="#ECC440"
                      strokeWidth="2"
                    />
                  </svg>
                </motion.div>

                <motion.div
                  className="absolute bottom-32 left-16"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <svg width="60" height="60" viewBox="0 0 60 60" className="opacity-30">
                    <circle cx="30" cy="30" r="28" fill="none" stroke="#ECC440" strokeWidth="2" />
                    <path d="M15 30 L30 15 L45 30 L30 45 Z" fill="#ECC440" opacity="0.3" />
                  </svg>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.button
            onClick={scrollToVision}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            whileHover={{ scale: 1.2 }}
          >
            <ChevronDown className="w-8 h-8 text-[#ECC440]" />
          </motion.button>
        </DropZone>

        {/* Section 2 - Vision */}
        <section
          id="vision-section"
          className="relative min-h-screen bg-[#151515] flex items-center justify-center overflow-hidden"
        >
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
            className="absolute top-12 left-6 md:left-12"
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

          {/* Background FUTURE text */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
            initial={{ opacity: 0, scale: 2 }}
            whileInView={{ opacity: 0.06, scale: 1.2 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h2
              className="text-[#ECC440] font-black whitespace-nowrap"
              style={{
                fontSize: 'clamp(10rem, 25vw, 25rem)',
                fontFamily: "'Playfair Display', serif",
              }}
            >
              FUTURE
            </h2>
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
      </div>
    </DndProvider>
  );
}