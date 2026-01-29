import { useState } from 'react';
import { ChevronDown, Search, Menu } from 'lucide-react';
import { DraggableImage } from './DraggableImage';
import { DropZone } from './DropZone';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

interface ImageItem {
  id: string;
  src: string;
  alt: string;
  x: number;
  y: number;
  size: number;
}

export function Hero() {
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

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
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
                <button className="flex items-center gap-1 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 rounded-md font-medium transition-colors">
                  Explore Programs
                  <ChevronDown className="w-4 h-4" />
                </button>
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
                <button className="p-2 hover:bg-gray-100 rounded-md">
                  <Search className="w-5 h-5 text-gray-700" />
                </button>
                <button className="px-6 py-2 bg-yellow-400 hover:bg-yellow-500 rounded-full font-semibold transition-colors">
                  LOGIN
                </button>
              </div>

              {/* Mobile menu button */}
              <button className="md:hidden p-2 hover:bg-gray-100 rounded-md">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <DropZone className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
              {/* Left Content */}
              <div className="space-y-6 z-10">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none">
                  <div className="text-black">LEARN</div>
                  <div className="relative inline-block">
                    <span className="text-black">THE </span>
                    <span className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-700 bg-clip-text text-transparent">
                      FUTURE
                    </span>
                  </div>
                  <div className="text-black mt-2">WAY</div>
                </h1>

                <p className="text-gray-700 text-lg max-w-md leading-relaxed">
                  Welcome to Hyntrixx, where we are shaping the future of learning today. Our
                  mission is to empower individuals full potential and achieve their educational
                  goal.
                </p>

                <button className="px-8 py-4 bg-yellow-400 hover:bg-yellow-500 rounded-md font-semibold text-base transition-colors shadow-md hover:shadow-lg flex items-center gap-2">
                  TRY FOR FREE
                  <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
                </button>
              </div>

              {/* Right Content - Hourglass Image */}
              <div className="relative h-[600px]">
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
                  <img
                    src="https://images.unsplash.com/photo-1719293846622-4101792a255d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VyZ2xhc3MlMjBwaW5rJTIwbW9kZXJufGVufDF8fHx8MTc2OTUxNjM3MXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Hourglass"
                    className="w-full max-w-md h-auto object-contain drop-shadow-2xl"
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
              </div>
            </div>
          </div>
        </DropZone>

        {/* Vision Section */}
        <div className="bg-black text-white py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button className="flex items-center gap-2 text-lg font-semibold hover:text-yellow-400 transition-colors">
              OUR VISION
              <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
            </button>
          </div>
        </div>
      </div>
    </DndProvider>
  );
}
