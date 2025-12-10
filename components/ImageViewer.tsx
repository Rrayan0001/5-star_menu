import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ImageViewerProps {
  imageUrl: string | null;
  onClose: () => void;
}

const ImageViewer: React.FC<ImageViewerProps> = ({ imageUrl, onClose }) => {
  useEffect(() => {
    if (imageUrl) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [imageUrl]);

  if (!imageUrl) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center touch-none">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/50 p-2 rounded-full z-10"
        aria-label="Close image"
      >
        <X size={28} />
      </button>

      <div className="w-full h-full overflow-auto flex items-center justify-center p-2">
        <img 
          src={imageUrl} 
          alt="Full size menu" 
          className="max-w-none w-full md:max-w-3xl h-auto object-contain shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
    </div>
  );
};

export default ImageViewer;