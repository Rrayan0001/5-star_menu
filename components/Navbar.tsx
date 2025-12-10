import React, { useRef, useEffect } from 'react';
import { MenuCategory } from '../types';

interface NavbarProps {
  categories: MenuCategory[];
  activeCategory: string;
  onCategoryClick: (id: string) => void;
  restaurantName: string;
}

const Navbar: React.FC<NavbarProps> = ({ categories, activeCategory, onCategoryClick, restaurantName }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll the active category into view within the horizontal list
  useEffect(() => {
    if (scrollContainerRef.current) {
      const activeEl = document.getElementById(`nav-item-${activeCategory}`);
      if (activeEl) {
        const container = scrollContainerRef.current;
        const scrollLeft = activeEl.offsetLeft - container.offsetWidth / 2 + activeEl.offsetWidth / 2;
        container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
      }
    }
  }, [activeCategory]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
      <div className="px-4 py-3 flex justify-between items-center max-w-2xl mx-auto">
        <h1 className="text-lg font-bold text-gray-900 tracking-tight truncate">
          {restaurantName}
        </h1>
      </div>

      {/* Horizontal Category List */}
      <nav className="relative">
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto no-scrollbar py-2 px-4 gap-2 snap-x max-w-2xl mx-auto"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`nav-item-${cat.id}`}
                onClick={() => onCategoryClick(cat.id)}
                className={`
                  flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 snap-center
                  ${isActive
                    ? (cat.id === 'veggie'
                      ? 'bg-green-600 text-white shadow-md transform scale-105'
                      : 'bg-brand-600 text-white shadow-md transform scale-105')
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 active:scale-95'}
                `}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Fade gradient on the right to indicate more content */}
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none md:hidden" />
      </nav>
    </header>
  );
};

export default Navbar;