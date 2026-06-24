import React, { useState } from 'react';
import { Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';

interface Image {
  id: string;
  url: string;
  alt: string;
}

export function ProductGallery({ images }: { images: Image[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible shrink-0 pb-2 md:pb-0 scrollbar-hide">
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setActiveIndex(i)}
            className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
              activeIndex === i ? 'border-nivarra-rose' : 'border-transparent hover:border-nivarra-rose/50'
            }`}
          >
            <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="relative flex-1 aspect-square bg-slate-50 dark:bg-slate-800/50 rounded-2xl overflow-hidden group">
        <img 
          src={images[activeIndex].url} 
          alt={images[activeIndex].alt} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        <button 
          onClick={() => setIsFullscreen(true)}
          className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-black/50 backdrop-blur rounded-full text-nivarra-text-primary hover:text-nivarra-rose transition-colors opacity-0 group-hover:opacity-100"
        >
          <Maximize2 size={18} />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
          {activeIndex + 1} / {images.length} Images
        </div>
      </div>
      
      {/* Fullscreen Viewer could be added here later */}
    </div>
  );
}
