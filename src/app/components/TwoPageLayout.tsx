import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search, Menu } from 'lucide-react';
import { DraggableImage } from './DraggableImage';
import { DropZone } from './DropZone';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Comet } from './Comet';
import { Stars } from './Stars';
import { AnimatedButton } from './AnimatedButton';

interface ImageItem {
  id: string;
  src: string;
  alt: string;
  x: number;
  y: number;
  size: number;
}

export function TwoPageLayout() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [images, setImages] = useState<ImageItem[]>([
    {
      id: 'img-1',
      src: 'https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGJ1c2luZXNzJTIwcGVyc29ufGVufDF8fHx8MTc2OTQ5NzQ0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Professional 1',
      x: 15,
      y: 15,
      size: 90,
    },
    {
      id: 'img-2',
      src: 'https://images.unsplash.com/photo-1706025090794-7ade2c1b6208?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc2OTQ5MDc3MXww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Professional 2',
      x: 85,
      y: 20,
      size: 85,
    },
    {
      id: 'img-3',
      src: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY5NDc3Njc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Professional 3',
      x: 82,
      y: 55,
      size: 80,
    },
  ]);

  const handleUpdatePosition = (id: string, x: number, y: number) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, x, y } : img))
    );
  };

  const handleUpdateImage = (id: string, newSrc: string) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, src: newSrc } : img))
    );
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handlePageTransition = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage((prev) => (prev === 0 ? 1 : 0));
      setTimeout(() => setIsTransitioning(false), 500);
    }, 1000);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="relative min-h-screen overflow-hidden">
        {/* Comet animations during transition */}
        <AnimatePresence>
          {isTransitioning && (
            <>
              {[...Array(8)].map((_, i) => (
                <Comet
                  key={`comet-${i}`}
                  delay={i * 0.15}
                  duration={1.5}
                  startX={-10}
                  startY={Math.random() * 100}
                  endX={110}
                  endY={Math.random() * 100}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {currentPage === 0 ? (
            <motion.div
              key="page1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100"
            >
              {/* Navigation */}
              <nav className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-md flex items-center justify-center text-black font-bold text-lg">
                        H
                      </div>
                      <span className="text-xl font-bold text-gray-900">Hyntrixx</span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-1 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 rounded-md font-medium transition-colors"
                      >
                        Explore Programs
                        <ChevronDown className="w-4 h-4" />
                      </motion.button>
                      <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                        Career Support
                      </a>
                      <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                        Success Stories
                      </a>
                      <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                        Enterprise
                      </a>
                      <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                        For Recruiters
                      </a>
                      <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                        More
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Right side */}
                    <div className="hidden md:flex items-center gap-4">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 hover:bg-gray-100 rounded-md"
                      >
                        <Search className="w-5 h-5 text-gray-700" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2 bg-yellow-400 hover:bg-yellow-500 rounded-full font-semibold transition-colors"
                      >
                        LOGIN
                      </motion.button>
                    </div>

                    {/* Mobile menu button */}
                    <button className="md:hidden p-2 hover:bg-gray-100 rounded-md">
                      <Menu className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </nav>

              {/* Hero Section - Page 1 */}
              <DropZone className="relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
                  <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
                    {/* Left Content */}
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8 }}
                      className="space-y-6 z-10"
                    >
                      <motion.h1
                        className="text-6xl md:text-7xl lg:text-8xl font-black leading-none"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      >
                        <div className="text-black">LEARN</div>
                        <div className="relative inline-block">
                          <span className="text-black">THE </span>
                          <motion.span
                            className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-700 bg-clip-text text-transparent"
                            animate={{
                              backgroundPosition: ['0%', '100%', '0%'],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                          >
                            FUTURE
                          </motion.span>
                        </div>
                        <div className="text-black mt-2">WAY</div>
                      </motion.h1>

                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-gray-700 text-lg max-w-md leading-relaxed"
                      >
                        Welcome to Hyntrixx, where we are shaping the future of learning today. Our
                        mission is to empower individuals full potential and achieve their
                        educational goal.
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                      >
                        <AnimatedButton>
                          <span className="flex items-center gap-2">
                            TRY FOR FREE
                            <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
                          </span>
                        </AnimatedButton>
                      </motion.div>
                    </motion.div>

                    {/* Right Content - Hourglass */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="relative h-[600px]"
                    >
                      {/* Hexagon Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <pattern
                              id="hexagons"
                              x="0"
                              y="0"
                              width="100"
                              height="87"
                              patternUnits="userSpaceOnUse"
                            >
                              <polygon
                                points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25"
                                fill="none"
                                stroke="#d1d5db"
                                strokeWidth="1"
                              />
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill="url(#hexagons)" />
                        </svg>
                      </div>

                      {/* Main Hourglass Image */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.img
                          src="https://images.unsplash.com/photo-1719293846622-4101792a255d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VyZ2xhc3MlMjBwaW5rJTIwbW9kZXJufGVufDF8fHx8MTc2OTUxNjM3MXww&ixlib=rb-4.1.0&q=80&w=1080"
                          alt="Hourglass"
                          className="w-full max-w-md h-auto object-contain drop-shadow-2xl"
                          animate={{
                            y: [0, -10, 0],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                      </div>

                      {/* Draggable Profile Images */}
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
                    </motion.div>
                  </div>
                </div>
              </DropZone>

              {/* Transition Button */}
              <div className="bg-black text-white py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <motion.button
                    onClick={handlePageTransition}
                    className="flex items-center gap-2 text-lg font-semibold hover:text-yellow-400 transition-colors"
                    whileHover={{ scale: 1.05, x: 10 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    OUR VISION
                    <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="page2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="min-h-screen bg-black text-white relative overflow-hidden"
            >
              {/* Stars background */}
              <Stars />

              {/* Continuous floating comets */}
              {[...Array(5)].map((_, i) => (
                <Comet
                  key={`comet-bg-${i}`}
                  delay={i * 2}
                  duration={4}
                  startX={-10}
                  startY={Math.random() * 100}
                  endX={110}
                  endY={Math.random() * 100}
                />
              ))}

              {/* Back button */}
              <div className="absolute top-6 left-6 z-20">
                <motion.button
                  onClick={handlePageTransition}
                  className="flex items-center gap-2 text-white hover:text-yellow-400 transition-colors"
                  whileHover={{ scale: 1.05, x: -10 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronDown className="w-5 h-5 rotate-90" />
                  <span className="font-semibold">BACK</span>
                </motion.button>
              </div>

              {/* Page 2 Content */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-screen flex items-center">
                <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
                  {/* Left Content */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="space-y-8 z-10"
                  >
                    <motion.h2
                      className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                    >
                      LEARN THE BASICS IN A{' '}
                      <span className="text-yellow-400">MODERN WAY</span>
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                      className="text-xl text-gray-300 max-w-2xl leading-relaxed"
                    >
                      USING ADVANCED TECHNOLOGIES AND INNOVATIVE TEACHING METHODS
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                      className="flex gap-4"
                    >
                      <AnimatedButton variant="primary">GET STARTED</AnimatedButton>
                      <AnimatedButton variant="secondary">LEARN MORE</AnimatedButton>
                    </motion.div>
                  </motion.div>

                  {/* Right Content - Hexagon Pattern */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="relative h-[600px]"
                  >
                    {/* Large Hexagon Pattern */}
                    <div className="absolute inset-0 opacity-30">
                      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <pattern
                            id="hexagons-dark"
                            x="0"
                            y="0"
                            width="120"
                            height="104"
                            patternUnits="userSpaceOnUse"
                          >
                            <motion.polygon
                              points="60,0 111.96,30 111.96,90 60,120 8.04,90 8.04,30"
                              fill="none"
                              stroke="#4b5563"
                              strokeWidth="2"
                              initial={{ opacity: 0.3 }}
                              animate={{ opacity: [0.3, 0.6, 0.3] }}
                              transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }}
                            />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#hexagons-dark)" />
                      </svg>
                    </div>

                    {/* Floating hourglass */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.img
                        src="https://images.unsplash.com/photo-1719293846622-4101792a255d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VyZ2xhc3MlMjBwaW5rJTIwbW9kZXJufGVufDF8fHx8MTc2OTUxNjM3MXww&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Hourglass"
                        className="w-full max-w-sm h-auto object-contain opacity-60"
                        animate={{
                          y: [0, -20, 0],
                          rotate: [0, 5, 0, -5, 0],
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DndProvider>
  );
}
