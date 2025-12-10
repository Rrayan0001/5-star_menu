import React, { useState } from 'react';
import { MenuSectionData } from '../types';
import { ZoomIn, Loader2 } from 'lucide-react';

interface MenuSectionProps {
  data: MenuSectionData;
  onImageClick: (url: string) => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ data, onImageClick }) => {
  return (
    <section id={data.categoryId} className="scroll-mt-36 py-6 border-b border-gray-100 last:border-0">
      <div className="px-4 mb-4">
        <h2 className="text-2xl font-bold text-gray-800">{data.title}</h2>
        <p className="text-sm text-gray-500 mt-1">{data.description}</p>
      </div>
      
      <div className="flex flex-col gap-4 px-4">
        {data.imageUrls.map((url, index) => (
          <MenuImage 
            key={`${data.categoryId}-${index}`} 
            src={url} 
            alt={`${data.title} Menu Page ${index + 1}`}
            onClick={() => onImageClick(url)}
          />
        ))}
      </div>
    </section>
  );
};

interface MenuImageProps {
  src: string;
  alt: string;
  onClick: () => void;
}

const MenuImage: React.FC<MenuImageProps> = ({ src, alt, onClick }) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div 
      className="relative rounded-xl overflow-hidden shadow-sm border border-gray-200 bg-gray-100 cursor-zoom-in group"
      onClick={onClick}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      )}
      
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoading(false)}
        className={`w-full h-auto object-cover transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
      />
      
      {/* Zoom hint overlay */}
      <div className="absolute bottom-3 right-3 bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
        <ZoomIn size={20} />
      </div>
    </div>
  );
};

export default MenuSection;