"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Subcategory = {
  _id: string;
  name: string;
};

type Category = {
  _id: string;
  name: string;
  subcategories?: Subcategory[];
};

export default function Ribbon() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState<{ left: number; categoryId: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  const handleNavigation = (categoryName: string, subcategoryName?: string) => {
    if (subcategoryName) {
      router.push(
        `/Products?category=${encodeURIComponent(categoryName)}&subcategory=${encodeURIComponent(subcategoryName)}`
      );
    } else {
      router.push(`/Products?category=${encodeURIComponent(categoryName)}`);
    }
    setActiveCategory(null);
  };

  const handleCategoryHover = (categoryId: string, event: React.MouseEvent<HTMLButtonElement>) => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    
    // Calculate position for dropdown
    const button = event.currentTarget;
    const ribbonContainer = button.closest('.overflow-x-auto');
    if (ribbonContainer) {
      const buttonRect = button.getBoundingClientRect();
      const containerRect = ribbonContainer.getBoundingClientRect();
      const leftPosition = buttonRect.left - containerRect.left + ribbonContainer.scrollLeft;
      
      setDropdownPosition({ left: leftPosition, categoryId });
    }
    
    setActiveCategory(categoryId);
  };

  const handleCategoryLeave = () => {
    const timeout = setTimeout(() => {
      setActiveCategory(null);
      setDropdownPosition(null);
    }, 300);
    setHoverTimeout(timeout);
  };

  const handleDropdownEnter = () => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
  };

  const handleDropdownLeave = () => {
    handleCategoryLeave();
  };

  const getActiveCategory = () => {
    return categories.find(cat => cat._id === activeCategory);
  };

  return (
    <div className="relative w-full bg-gradient-to-r from-green-700 to-green-300 shadow-lg">
      {/* Ribbon container with scroll */}
      <div className="overflow-x-auto py-2 px-4">
        <div className="flex flex-nowrap gap-2 md:gap-4 w-max">
          {categories.map((category) => {
            const hasSubcategories = category.subcategories && category.subcategories.length > 0;
            
            return (
              <button
                key={category._id}
                className={`flex items-center text-white font-semibold px-3 py-2 rounded hover:bg-green-800 transition-colors whitespace-nowrap ${
                  activeCategory === category._id ? "bg-green-800" : ""
                }`}
                onMouseEnter={(e) => !isMobile && hasSubcategories && handleCategoryHover(category._id, e)}
                onMouseLeave={!isMobile ? handleCategoryLeave : undefined}
                onClick={(e) => {
                  if (isMobile && hasSubcategories) {
                    if (activeCategory === category._id) {
                      setActiveCategory(null);
                      setDropdownPosition(null);
                    } else {
                      handleCategoryHover(category._id, e);
                    }
                  } else if (!hasSubcategories) {
                    handleNavigation(category.name);
                  }
                }}
              >
                <span>{category.name}</span>
                {hasSubcategories && (
                  <span className="ml-2 transform transition-transform">
                    {activeCategory === category._id ? "▴" : "▾"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single dropdown positioned absolutely */}
      {activeCategory && dropdownPosition && getActiveCategory()?.subcategories && (
        <div
          className="absolute bg-gradient-to-br from-white via-green-50 to-green-100 shadow-2xl rounded-xl border-2 border-green-300/30 backdrop-blur-sm py-3 min-w-[220px] max-w-[280px] z-[99999] animate-in slide-in-from-top-2 duration-200"
          style={{
            top: '100%',
            left: `${dropdownPosition.left}px`,
            marginTop: '0.5rem',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(34, 197, 94, 0.1)'
          }}
          onMouseEnter={!isMobile ? handleDropdownEnter : undefined}
          onMouseLeave={!isMobile ? handleDropdownLeave : undefined}
        >
          {/* Beautiful arrow pointing up */}
          <div 
            className="absolute -top-3 w-6 h-6 bg-gradient-to-br from-white to-green-50 border-l-2 border-t-2 border-green-300/30 transform rotate-45 shadow-lg"
            style={{ left: '20px' }}
          ></div>
          
          {/* Header with gradient */}
          <div className="px-4 pb-2 mb-2 border-b border-green-200/50">
            <h3 className="text-sm font-bold text-green-800 uppercase tracking-wide">
              {getActiveCategory()?.name}
            </h3>
          </div>
          
          {/* Subcategory items */}
          <div className="space-y-2">
            {getActiveCategory()?.subcategories?.map((subcategory, index) => (
              <button
                key={subcategory._id}
                className="group block w-full px-4 py-3 text-left bg-gradient-to-r from-white/80 via-green-50/60 to-white/80 hover:from-green-200 hover:via-green-300 hover:to-green-200 text-gray-700 hover:text-green-900 transition-all duration-300 text-sm font-medium rounded-xl mx-2 relative overflow-hidden shadow-sm hover:shadow-lg border border-green-100/50 hover:border-green-300/70 backdrop-blur-sm"
                onClick={() => handleNavigation(getActiveCategory()!.name, subcategory.name)}
                style={{
                  animationDelay: `${index * 50}ms`
                }}
              >
                {/* Animated background overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 via-emerald-400/30 to-green-500/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-xl"></div>
                
                {/* Pulsing background effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-300/10 via-transparent to-green-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                
                {/* Content */}
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-400 to-green-600 group-hover:from-green-600 group-hover:to-emerald-600 transition-all duration-300 group-hover:scale-125 transform shadow-sm group-hover:shadow-md"></div>
                  <span className="group-hover:translate-x-1 transition-transform duration-300 font-medium group-hover:font-semibold">
                    {subcategory.name}
                  </span>
                </div>
                
                {/* Multiple shine effects */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 rounded-xl"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-green-200/20 to-transparent transform rotate-45 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-xl"></div>
                
                {/* Border glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-400/0 via-green-400/50 to-green-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10"></div>
              </button>
            ))}
          </div>
          
          {/* Bottom gradient border */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-b-xl"></div>
        </div>
      )}

      {/* Overlay for mobile when dropdown is open */}
      {isMobile && activeCategory && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[99998]"
          onClick={() => {
            setActiveCategory(null);
            setDropdownPosition(null);
          }}
        />
      )}
    </div>
  );
}