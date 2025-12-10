import React, { useState, useEffect, useCallback } from 'react';
import { CATEGORIES, MENU_SECTIONS, RESTAURANT_CONFIG } from './constants';
import Navbar from './components/Navbar';
import MenuSection from './components/MenuSection';
import WhatsAppFloat from './components/WhatsAppFloat';
import ImageViewer from './components/ImageViewer';
import { UtensilsCrossed } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0].id);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Scroll Spy Logic
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section is near middle/top
      threshold: 0
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveCategory(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    MENU_SECTIONS.forEach((section) => {
      const element = document.getElementById(section.categoryId);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Prevent right click (Security/Anti-abuse requirement)
  useEffect(() => {
    const handleContext = (e: MouseEvent) => e.preventDefault();
    document.addEventListener('contextmenu', handleContext);
    return () => document.removeEventListener('contextmenu', handleContext);
  }, []);

  const handleCategoryClick = useCallback((categoryId: string) => {
    const element = document.getElementById(categoryId);
    if (element) {
      // Offset for the sticky navbar
      const y = element.getBoundingClientRect().top + window.pageYOffset - 140;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveCategory(categoryId); // Immediate feedback
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Navbar 
        categories={CATEGORIES} 
        activeCategory={activeCategory} 
        onCategoryClick={handleCategoryClick}
        restaurantName={RESTAURANT_CONFIG.name}
      />

      <main className="max-w-2xl mx-auto bg-white min-h-screen shadow-xl shadow-gray-200/50">
        {/* Hero / Intro */}
        <div className="px-6 py-8 text-center bg-gradient-to-b from-brand-50 to-white">
          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
            <UtensilsCrossed size={32} />
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-2">Welcome to {RESTAURANT_CONFIG.name}</h2>
          <p className="text-gray-500 text-sm">Scan, browse, and order directly on WhatsApp.</p>
        </div>

        {/* Menu Sections */}
        {MENU_SECTIONS.map((section) => (
          <MenuSection 
            key={section.categoryId} 
            data={section} 
            onImageClick={setSelectedImage}
          />
        ))}

        {/* Footer info */}
        <div className="py-12 text-center text-gray-400 text-xs">
          <p>© {new Date().getFullYear()} {RESTAURANT_CONFIG.name}</p>
          <p className="mt-1">Images for display purposes only.</p>
        </div>
      </main>

      <WhatsAppFloat config={RESTAURANT_CONFIG} />
      
      <ImageViewer 
        imageUrl={selectedImage} 
        onClose={() => setSelectedImage(null)} 
      />
    </div>
  );
};

export default App;